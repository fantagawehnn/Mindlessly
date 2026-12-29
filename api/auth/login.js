const cookie = (name, value, maxAge) => `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
const redirect = (res, url, headers = {}) => { res.writeHead(302, { Location: url, 'Cache-Control': 'no-store', ...headers }); res.end(); };
module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const { GOOGLE_CLIENT_ID, MINDLESSLY_APP_URL, MINDLESSLY_ALLOWED_EMAILS, MINDLESSLY_SESSION_SECRET } = process.env;
  const emails = [...new Set((MINDLESSLY_ALLOWED_EMAILS || '').split(/[;,]/).map(x => x.trim().toLowerCase()).filter(Boolean))];
  if (!GOOGLE_CLIENT_ID || !MINDLESSLY_APP_URL || !MINDLESSLY_SESSION_SECRET || MINDLESSLY_SESSION_SECRET.length < 32 || emails.length !== 2) {
    return redirect(res, '/login.html?error=setup');
  }
  const state = require('node:crypto').randomBytes(32).toString('base64url');
  const callback = MINDLESSLY_APP_URL.replace(/\/$/, '') + '/api/auth/callback';
  const params = new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, redirect_uri: callback, response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account' });
  return redirect(res, 'https://accounts.google.com/o/oauth2/v2/auth?' + params.toString(), { 'Set-Cookie': cookie('mindlessly_oauth_state', state, 600) });
};
