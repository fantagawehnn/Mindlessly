import http.server,functools,os,subprocess,shutil
D=os.path.dirname(os.path.abspath(__file__))
T=shutil.which('tesseract') or next((p for p in [r'C:\\Program Files\\Tesseract-OCR\\tesseract.exe'] if os.path.exists(p)),None)
L=subprocess.run([T,'--list-langs'],capture_output=True,text=True).stdout.split() if T else []
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript'}
    def do_POST(s):
        if not T or not s.path.startswith('/ocr') or s.headers.get('Origin') not in ('http://localhost:8765','http://127.0.0.1:8765'): return s.send_error(404)
        lang='deu' if 'lang=deu' in s.path and 'deu' in L else 'eng'
        r=subprocess.run([T,'stdin','stdout','-l',lang,'--psm',next((x for x in ('3','4') if 'psm='+x+'&' in s.path),'11'),'tsv'],input=s.rfile.read(int(s.headers['Content-Length'])),capture_output=True,timeout=90)
        s.send_response(200 if r.returncode==0 else 500);s.send_header('Content-Type','text/plain; charset=utf-8');s.end_headers();s.wfile.write(r.stdout)
print('Mindlessly: http://localhost:8765 | Texterkennung:',', '.join(L) if T else 'nicht installiert')
http.server.ThreadingHTTPServer(('127.0.0.1',8765),functools.partial(H,directory=D)).serve_forever()
