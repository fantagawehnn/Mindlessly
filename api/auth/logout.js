module.exports = function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).end();
  res.writeHead(302, { Location:'/login.html', 'Cache-Control':'no-store', 'Set-Cookie':'mindlessly_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' + (process.env.NODE_ENV === 'production' ? '; Secure' : '') });
  res.end();
};
