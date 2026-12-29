const crypto = require('node:crypto');
const cookie = (name, value, maxAge) => `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
const redirect = (res, url, headers = {}) => { res.writeHead(302, { Location: url, 'Cache-Control': 'no-store', ...headers }); res.end(); };
const cookies = req => Object.fromEntries(String(req.headers.cookie || '').split(';').map(x => { const i=x.indexOf('='); return i<0?['','']:[x.slice(0,i).trim(),decodeURIComponent(x.slice(i+1).trim())]; }));
const allowed = () => [...new Set((process.env.MINDLESSLY_ALLOWED_EMAILS || '').split(/[;,]/).map(x => x.trim().toLowerCase()).filter(Boolean))];
function sign(value, secret) { return crypto.createHmac('sha256', secret).update(value).digest('base64url'); }
module.exports = async function handler(req, res) {
  const clearState = cookie('mindlessly_oauth_state', '', 0);
  const stateCookie = cookies(req).mindlessly_oauth_state;
  const fail = code => redirect(res, '/login.html?error=' + code, { 'Set-Cookie': [clearState, cookie('mindlessly_session', '', 0)] });
  if (req.method !== 'GET') return res.status(405).end();
  if (req.query?.error) return fail('cancelled');
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, MINDLESSLY_APP_URL, MINDLESSLY_ALLOWED_EMAILS, MINDLESSLY_SESSION_SECRET } = process.env;
  const emails = allowed();
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !MINDLESSLY_APP_URL || !MINDLESSLY_SESSION_SECRET || MINDLESSLY_SESSION_SECRET.length < 32 || emails.length !== 2) return fail('setup');
  const state = String(req.query?.state || '');
  const code = String(req.query?.code || '');
  if (!state || !code || !stateCookie || state.length !== stateCookie.length || !crypto.timingSafeEqual(Buffer.from(state), Buffer.from(stateCookie))) return fail('state');
  try {
    const callback = MINDLESSLY_APP_URL.replace(/\/$/, '') + '/api/auth/callback';
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams({ code, client_id:GOOGLE_CLIENT_ID, client_secret:GOOGLE_CLIENT_SECRET, redirect_uri:callback, grant_type:'authorization_code' }) });
    if (!tokenResponse.ok) return fail('oauth');
    const token = await tokenResponse.json();
    const profileResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers:{ Authorization:'Bearer '+token.access_token } });
    if (!profileResponse.ok) return fail('oauth');
    const profile = await profileResponse.json();
    const email = String(profile.email || '').trim().toLowerCase();
    if (profile.email_verified !== true || !emails.includes(email)) return fail('denied');
    const now = Math.floor(Date.now()/1000);
    const payload = Buffer.from(JSON.stringify({ email, name:String(profile.name || '').slice(0,120), exp:now+7*24*60*60, iat:now })).toString('base64url');
    const value = payload + '.' + sign(payload, MINDLESSLY_SESSION_SECRET);
    return redirect(res, '/index.html', { 'Set-Cookie':[clearState,cookie('mindlessly_session',value,7*24*60*60)] });
  } catch { return fail('oauth'); }
};
