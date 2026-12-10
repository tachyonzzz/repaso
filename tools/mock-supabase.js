/* Developer tool: a tiny local stand-in for the parts of Supabase that Repaso uses
   (email/password auth, the progress table and the admin_overview function), so the account
   flow and the control panel can be tested offline.
     node tools/mock-supabase.js [port] [--confirm]      (--confirm: sign-up needs email confirmation)
   POST /__admin {"email": "..."} puts an account on the admins list.                          */
const http = require('http');
const port = Number(process.argv[2]) || 8790, needConfirm = process.argv.includes('--confirm');
const users = {}, tokens = {}, rows = {}, admins = new Set(), stats = { pushes: 0 };
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Content-Type': 'application/json' };
const send = (res, code, body) => { res.writeHead(code, cors); res.end(body == null ? '' : JSON.stringify(body)); };
const session = u => { const a = 'a_' + Math.random().toString(36).slice(2), r = 'r_' + Math.random().toString(36).slice(2); tokens[a] = u.id; tokens[r] = u.id; return { access_token: a, refresh_token: r, expires_in: 3600, user: { id: u.id, email: u.email } }; };
http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204);
  let raw = ''; req.on('data', c => { raw += c; });
  req.on('end', () => {
    const body = raw ? JSON.parse(raw) : {}, url = new URL(req.url, 'http://x'), auth = (req.headers.authorization || '').replace('Bearer ', '');
    if (url.pathname === '/auth/v1/signup') {
      const email = (body.email || '').toLowerCase();
      if (!body.password || body.password.length < 6) return send(res, 422, { error_code: 'weak_password', msg: 'weak' });
      if (users[email]) return send(res, 422, { error_code: 'user_already_exists', msg: 'exists' });
      const u = users[email] = { id: 'u-' + Object.keys(users).length + '-' + Math.random().toString(16).slice(2, 8), email, password: body.password, confirmed: !needConfirm, created: new Date().toISOString() };
      return send(res, 200, needConfirm ? { id: u.id, email } : session(u));
    }
    if (url.pathname === '/auth/v1/token') {
      if (url.searchParams.get('grant_type') === 'refresh_token') { const id = tokens[body.refresh_token]; const u = Object.values(users).find(x => x.id === id); return u ? send(res, 200, session(u)) : send(res, 400, { error_code: 'refresh_token_not_found' }); }
      const u = users[(body.email || '').toLowerCase()];
      if (!u || u.password !== body.password) return send(res, 400, { error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
      if (!u.confirmed) return send(res, 400, { error_code: 'email_not_confirmed', msg: 'Email not confirmed' });
      u.lastIn = new Date().toISOString();
      return send(res, 200, session(u));
    }
    if (url.pathname === '/__admin') { const u = users[(body.email || '').toLowerCase()]; if (u) admins.add(u.id); return send(res, u ? 200 : 404, { ok: !!u }); }
    if (url.pathname === '/rest/v1/rpc/admin_overview') {
      const uid = tokens[auth];
      if (!uid) return send(res, 401, { code: 'PGRST301', message: 'JWT invalid' });
      if (!admins.has(uid)) return send(res, 403, { code: '42501', message: 'not_admin', hint: 'This account is not in the admins list.' });
      return send(res, 200, Object.values(users).map(u => { const r = rows[u.id]; const data = r ? Object.assign({}, r.data) : null; if (data) delete data.log;
        return { user_id: u.id, email: u.email, created_at: u.created, last_sign_in_at: u.lastIn || null, updated_at: r ? r.updated_at : null, data }; }));
    }
    if (url.pathname === '/__confirm') { Object.values(users).forEach(u => { u.confirmed = true; }); return send(res, 200, { ok: true }); }
    if (url.pathname === '/__state') return send(res, 200, { users: Object.keys(users), rows: Object.keys(rows).map(k => ({ user: k, xp: rows[k].data.xp, savedAt: rows[k].data.savedAt, bytes: JSON.stringify(rows[k]).length })), pushes: stats.pushes });
    if (url.pathname === '/__drop') { Object.keys(tokens).forEach(k => delete tokens[k]); return send(res, 200, { ok: true }); }
    if (url.pathname === '/rest/v1/progress') {
      const uid = tokens[auth];
      if (!uid) return send(res, 401, { code: 'PGRST301', message: 'JWT invalid' });
      if (req.method === 'GET') { const want = (url.searchParams.get('user_id') || '').replace('eq.', ''); return send(res, 200, want === uid && rows[uid] ? [{ data: rows[uid].data }] : []); }
      if (req.method === 'POST') { if (body.user_id !== uid) return send(res, 403, { message: 'row-level security' }); rows[uid] = body; stats.pushes++; return send(res, 201); }
    }
    send(res, 404, { message: 'not found' });
  });
}).listen(port, '127.0.0.1', () => console.log('mock Supabase on ' + port + (needConfirm ? ' (email confirmation required)' : '')));
