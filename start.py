import functools
import http.server
import os
import shutil
import socket
import subprocess
import threading
from urllib.parse import parse_qs, urlsplit

D = os.path.dirname(os.path.abspath(__file__))
T = shutil.which("tesseract") or next(
    (p for p in [r"C:\\Program Files\\Tesseract-OCR\\tesseract.exe"] if os.path.exists(p)),
    None,
)
L = subprocess.run([T, "--list-langs"], capture_output=True, text=True, timeout=10).stdout.split() if T else []

OCR_MAX_BYTES = 20 * 1024 * 1024
OCR_TIMEOUT_SECONDS = 90
OCR_BODY_TIMEOUT_SECONDS = 10
OCR_CONCURRENCY = threading.BoundedSemaphore(2)
ALLOWED_HOSTS = {"localhost:8765", "127.0.0.1:8765"}
ALLOWED_ORIGINS = {"http://localhost:8765", "http://127.0.0.1:8765"}
ALLOWED_CONTENT_TYPES = {"image/png", "image/jpeg", "image/webp", "image/tiff", "image/bmp"}


class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".js": "text/javascript",
    }

    def do_POST(self):
        parsed = urlsplit(self.path)
        if parsed.path != "/ocr" or not T:
            return self.send_error(404)

        # The local endpoint is intentionally same-origin and loopback-only.
        if self.headers.get("Origin") not in ALLOWED_ORIGINS:
            return self.send_error(403, "Origin not allowed")
        if (self.headers.get("Host") or "").lower() not in ALLOWED_HOSTS:
            return self.send_error(403, "Host not allowed")

        content_type = (self.headers.get("Content-Type") or "").split(";", 1)[0].strip().lower()
        if content_type not in ALLOWED_CONTENT_TYPES:
            return self.send_error(415, "Unsupported image content type")

        try:
            length = int(self.headers.get("Content-Length", ""))
        except (TypeError, ValueError):
            return self.send_error(411, "Content-Length required")
        if length <= 0:
            return self.send_error(400, "Empty request body")
        if length > OCR_MAX_BYTES:
            return self.send_error(413, "Image exceeds the 20 MiB OCR limit")

        if not OCR_CONCURRENCY.acquire(blocking=False):
            self.send_response(503)
            self.send_header("Retry-After", "2")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        try:
            # Bound how long a local client may take to deliver the declared body.
            self.connection.settimeout(OCR_BODY_TIMEOUT_SECONDS)
            try:
                image = self.rfile.read(length)
            except socket.timeout:
                return self.send_error(408, "Request body read timed out")
            if len(image) != length:
                return self.send_error(400, "Incomplete request body")

            query = parse_qs(parsed.query)
            requested_lang = query.get("lang", ["eng"])[0]
            lang = "deu" if requested_lang == "deu" and "deu" in L else "eng"
            requested_psm = query.get("psm", ["11"])[0]
            psm = requested_psm if requested_psm in {"3", "4"} else "11"

            try:
                result = subprocess.run(
                    [T, "stdin", "stdout", "-l", lang, "--psm", psm, "tsv"],
                    input=image,
                    capture_output=True,
                    timeout=OCR_TIMEOUT_SECONDS,
                    check=False,
                )
            except subprocess.TimeoutExpired:
                return self.send_error(504, "OCR processing timed out")

            body = result.stdout if result.returncode == 0 else b"OCR processing failed"
            self.send_response(200 if result.returncode == 0 else 422)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        finally:
            OCR_CONCURRENCY.release()


print("Mindlessly: http://localhost:8765 | Texterkennung:", ", ".join(L) if T else "nicht installiert")
http.server.ThreadingHTTPServer(
    ("127.0.0.1", 8765),
    functools.partial(H, directory=D),
).serve_forever()
