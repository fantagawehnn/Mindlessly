const COOKIE = 'mindlessly_session';
const enc = new TextEncoder();
const allowed = () => [...new Set((process.env.MINDLESSLY_ALLOWED_EMAILS || '').split(/[;,]/).map(x => x.trim().toLowerCase()).filter(Boolean))];
function decode(value) {
  try {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  } catch { return null; }
}
export async function middleware(request) {
  const secret = process.env.MINDLESSLY_SESSION_SECRET;
  const emails = allowed();
  const raw = request.cookies.get(COOKIE)?.value || '';
  const [payload, signature, extra] = raw.split('.');
  let valid = false;
  if (secret && secret.length >= 32 && emails.length === 2 && payload && signature && !extra) {
    try {
      const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
      const sig = decode(signature);
      const body = decode(payload);
      if (sig && body && await crypto.subtle.verify('HMAC', key, sig, enc.encode(payload))) {
        const session = JSON.parse(new TextDecoder().decode(body));
        valid = emails.includes(String(session.email || '').toLowerCase()) && Number(session.exp) > Math.floor(Date.now() / 1000);
      }
    } catch { valid = false; }
  }
  if (valid) return;
  const url = new URL('/login.html', request.url);
  if (!secret || secret.length < 32 || emails.length !== 2) url.searchParams.set('error', 'setup');
  return Response.redirect(url, 302);
}
export const config = { matcher: ['/((?!login\\.html|api/auth/).*)'] };
