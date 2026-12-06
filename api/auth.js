// /api/auth — MIRU accounts
// GET ?providers=1             → which sign-in methods are switched on (no token needed)
// GET                          → the signed-in account
// POST {op:'guest'}            → guest account (+ welcome diamonds from the console config)
// POST {op:'register', email, password, name}   (upgrades the current guest when its token is sent)
// POST {op:'login', email, password}
// POST {op:'google', idToken} / {op:'apple', idToken, name}   → sign in or create; links to the current guest when possible
// POST {op:'forgot', email}    → 6-digit code by email (Resend);  {op:'reset', email, code, password}
// POST {op:'password', old, password}   change password (signed in)
// POST {op:'logout_all'}       → every other device is signed out
// POST {op:'profile', name}    → rename
// POST {op:'delete'}           → delete the account (App Store requirement): personal data removed, works taken down
const L = require('./_lib');
const Apple = require('./_apple');

const maskPhone = p => p ? String(p).slice(0, 3) + '•••' + String(p).slice(-4) : null;
const pubUser = u => ({ id: u.id, email: u.email || null, phone: maskPhone(u.phone), name: u.name || null, avatar: u.avatar || null, provider: u.provider || (u.email ? 'email' : u.phone ? 'phone' : 'guest'), created_at: u.created_at });
function blocked(u) { return u.status === 'banned' && (!u.ban_until || new Date(u.ban_until) > new Date()); }

async function newUser(sql, fields) {
  const cfg = await L.config(), id = L.newId('u_'), gems = Number(cfg.welcome_gems) || 0;
  if (!Number.isSafeInteger(gems) || gems < 0) throw new Error('invalid welcome diamond configuration');
  const reward = JSON.stringify({ delta: gems * 100, reason: 'welcome', key: 'welcome:' + id });   /* 2026-12-05 钻石 ×10 */
  const rows = await sql(`WITH new_user AS (
    INSERT INTO users (id, email, pass, name, lang, provider, google_sub, apple_sub, avatar, platform)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *
  ) SELECT to_jsonb(n) AS account, miru_wallet_write(n.id,$11::jsonb) AS wallet FROM new_user n`,
    [id, fields.email || null, fields.pass || null, fields.name || null, fields.lang || null,
      fields.provider || 'guest', fields.google_sub || null, fields.apple_sub || null,
      fields.avatar || null, fields.platform || null, reward]);
  return { user: rows[0].account, gems: rows[0].wallet.gems };
}
async function signedIn(res, sql, u, extra) {
  if (blocked(u)) return L.send(res, 403, { error: 'banned', reason: u.ban_reason || '', until: u.ban_until });
  if (u.status === 'deleted') return L.bad(res, 'account deleted', 401);
  if (u.status === 'deletion_pending') return L.send(res, 409, { error: 'account deletion pending', action: 'retry_account_deletion', retryable: true });
  await sql('UPDATE users SET last_seen=now() WHERE id=$1', [u.id]);
  const w = await sql('SELECT gems FROM wallet WHERE user_id=$1', [u.id]);
  return L.send(res, 200, Object.assign({ token: L.tokenFor(u.id, u.role, u.tv), user: pubUser(u), gems: w[0] ? w[0].gems : 0 }, extra || {}));
}
async function currentGuest(sql, req) {
  const cur = L.who(req); if (!cur || cur.adm) return null;
  const r = await sql('SELECT * FROM users WHERE id=$1', [cur.uid]); const u = r[0];
  return u && !u.email && !u.phone && !u.google_sub && !u.apple_sub && u.status !== 'deleted' ? u : null;
}

const codeMail = (code, what) => ({ subject: 'MIRU ' + (what === 'reg' ? 'sign-up' : 'password reset') + ' code: ' + code + ' · 验证码',
  html: `<div style="font-family:-apple-system,Segoe UI,sans-serif;max-width:420px;margin:auto;padding:24px;color:#222"><h2 style="margin:0 0 8px">MIRU</h2><p>Your ${what === 'reg' ? 'sign-up' : 'password reset'} code is</p><p style="font-size:30px;font-weight:800;letter-spacing:6px;margin:6px 0">${code}</p><p style="color:#666;font-size:13px">It expires in 15 minutes. If you didn't ask for this, you can ignore this email.</p><hr style="border:0;border-top:1px solid #eee"><p style="color:#666;font-size:13px">你的 MIRU 验证码是 <b>${code}</b>，15 分钟内有效。如果不是你本人操作，请忽略这封邮件。</p></div>`,
  text: 'Your MIRU code: ' + code + ' (15 minutes). 你的 MIRU 验证码：' + code + '（15 分钟内有效）' });
module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res)) return;
  if (!L.hasAuthSecret()) return L.bad(res, 'authentication not configured', 503);
  const q = req.query || {};
  if (req.method === 'GET' && q.session === '1') { if (await L.needAI(req, res)) return L.send(res, 200, { ok: true }); return; }
  const sql = await L.db();
  if (req.method === 'GET') {
    if (q.providers) { const cfg = await L.config(); const o = L.oauthConfig(); return L.send(res, 200, { google: o.google, apple: o.apple, email: true, reset: L.hasMail(), verify: L.hasMail(), sms: L.hasSMS(), firebase: L.firebaseConfig(), mail: L.hasBrevoMail() ? 'brevo' : L.hasSES() ? 'ses' : L.hasMail() ? 'resend' : null, guest: cfg.guest_allowed !== false, gredirect: process.env.GOOGLE_REDIRECT === '1' }); }
    const u = await L.needActive(req, res); if (!u) return;
    const r = await sql('SELECT * FROM users WHERE id=$1', [u.uid]);
    return L.send(res, 200, { user: pubUser(r[0]) });
  }
  const b = L.jsonBody(req), op = b.op;
  if (op === 'apple_challenge') {
    try { if (!(await L.bump('apple:' + L.ip(req), 'apple_challenge', 60))) return L.bad(res, 'too many Apple sign-in requests', 429); return L.send(res, 200, await Apple.challenge(sql, b, req)); }
    catch (e) { return L.send(res, e.code || 500, { error: e.message, action: e.action, retryable: !!e.retryable }); }
  }
  if (op === 'delete') {
    const cur = L.needUser(req, res); if (!cur) return;
    if (cur.adm) return L.bad(res, 'admin token', 401);
    const u = (await sql('SELECT * FROM users WHERE id=$1', [cur.uid]))[0];
    if (!u) return L.bad(res, 'account not found', 401);
    try { return L.send(res, 200, await Apple.deleteAccount(sql, { ...u, tv: cur.tv || 0 }, L)); }
    catch (e) { return L.send(res, e.code || 503, { error: e.message, action: e.action || 'retry_account_deletion', retryable: e.retryable !== false }); }
  }

  if (op === 'adult_confirm') {
    const cfg = await L.config(); if (cfg.adult_enabled !== true || cfg.adult_self_verify !== true) return L.bad(res, 'self confirmation is off', 403);
    const u = await L.needActive(req, res); if (!u) return;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(b.birthDate || '')); if (!m) return L.bad(res, 'birthDate YYYY-MM-DD required');
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])), t = new Date();
    let age = t.getUTCFullYear() - d.getUTCFullYear(); if (t.getUTCMonth() < d.getUTCMonth() || (t.getUTCMonth() === d.getUTCMonth() && t.getUTCDate() < d.getUTCDate())) age--;
    if (!(+m[1] > 1900 && age >= 18 && age < 120)) return L.bad(res, 'must be 18 or older', 403);
    await sql('UPDATE users SET adult_verified_at=now(), adult_verified_by=$2 WHERE id=$1', [u.uid, 'self · ' + m[0] + ' · ' + (L.region(req).code || '?')]);
    return L.send(res, 200, { ok: true });
  }
  if (op === 'guest') {
    const cfg = await L.config(); if (cfg.guest_allowed === false) return L.bad(res, 'please sign in', 403);
    const { user, gems } = await newUser(sql, { name: String(b.name || '').slice(0, 40) || null, lang: String(b.lang || '').slice(0, 5) || null, platform: String(b.platform || '').slice(0, 20) || null });
    return L.send(res, 200, { token: L.tokenFor(user.id), user: pubUser(user), gems });
  }

  if (op === 'google' || op === 'apple') {
    let p; try { p = op === 'google' ? await L.verifyGoogle(String(b.idToken || '')) : await Apple.authenticate(sql, b, req); } catch (e) { return L.send(res, e.code || 401, { error: String(e.message || e), action: e.action, retryable: !!e.retryable }); }
    const finish = async (user, extra) => {
      if (op === 'apple' && user.status !== 'deleted' && user.status !== 'deletion_pending' && !blocked(user)) {
        try { await Apple.saveGrant(sql, user.id, p); }
        catch (e) { if (!e.action) throw e; return L.send(res, e.code || 503, { error: e.message, action: e.action, retryable: !!e.retryable }); }
      }
      return signedIn(res, sql, user, extra);
    };
    const col = op === 'google' ? 'google_sub' : 'apple_sub';
    let r = await sql(`SELECT * FROM users WHERE ${col}=$1`, [p.sub]);
    if (r[0]) return finish(r[0], { restored: true });
    if (p.email) {
      r = await sql('SELECT * FROM users WHERE email=$1', [p.email]);
      if (r[0]) { await sql(`UPDATE users SET ${col}=$2, avatar=COALESCE(avatar,$3) WHERE id=$1`, [r[0].id, p.sub, p.avatar]); r[0][col] = p.sub; return finish(r[0], { restored: true }); }
    }
    const name = (b.name && String(b.name).slice(0, 40)) || p.name || null;
    const g = await currentGuest(sql, req);
    if (g) {
      const up = await sql(`UPDATE users SET ${col}=$2, email=COALESCE(email,$3), name=COALESCE(name,$4), avatar=COALESCE(avatar,$5), provider=$6 WHERE id=$1 RETURNING *`, [g.id, p.sub, p.email, name, p.avatar, op]);
      return finish(up[0], { linked: true });
    }
    const { user } = await newUser(sql, { provider: op, [col]: p.sub, email: p.email, name, avatar: p.avatar });
    return finish(user, { created: true });
  }

  /* phone sign-in through Firebase: POST {op:'firebase', idToken, name?} */
  if (op === 'firebase') {
    let f; try { f = await L.verifyFirebase(b.idToken); } catch (e) { return L.bad(res, String(e.message || e), 401); }
    const phone = f.phone;
    const ex = await sql("SELECT * FROM users WHERE phone=$1 AND status<>'deleted'", [phone]);
    if (ex[0]) return signedIn(res, sql, ex[0], { restored: true });
    const g = await currentGuest(sql, req);
    if (g) { const up = await sql("UPDATE users SET phone=$2, name=COALESCE($3,name), provider='phone' WHERE id=$1 RETURNING *", [g.id, phone, b.name || null]); return signedIn(res, sql, up[0], { linked: true }); }
    const { user } = await newUser(sql, { provider: 'phone', name: b.name || null, lang: b.lang || null });
    const up = await sql('UPDATE users SET phone=$2 WHERE id=$1 RETURNING *', [user.id, phone]);
    return signedIn(res, sql, up[0], { created: true });
  }
  /* phone sign-in / sign-up: POST {op:'smscode', phone} → 6-digit SMS; POST {op:'sms', phone, code, name?} → signed in
     (existing phone → that account; otherwise the current guest is upgraded, or a new account is made) */
  if (op === 'smscode' || op === 'sms') {
    const phone = String(b.phone || '').replace(/[\s()\-.]/g, '');
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) return L.bad(res, 'invalid phone');
    if (!L.hasSMS()) return L.send(res, 501, { error: 'sms not configured' });
    if (op === 'smscode') {
      if (!(await L.bump('sms:' + phone, 'smscode', 5)) || !(await L.bump('smsip:' + L.ip(req), 'smscode', 10))) return L.bad(res, 'too many requests, try later', 429);
      const code = String(L.crypto.randomInt(100000, 1000000));
      await sql("INSERT INTO reset_codes (email, code, exp, tries) VALUES ($1,$2, now() + interval '10 minutes', 0) ON CONFLICT (email) DO UPDATE SET code=$2, exp=now() + interval '10 minutes', tries=0", ['sms:' + phone, L.hashPass(code)]);
      const ok = await L.sendSMS(phone, 'MIRU code: ' + code + '. Valid 10 min. Don\'t share it. Reply STOP to opt out.');
      if (!ok) return L.send(res, 502, { error: 'could not send the SMS', detail: L.smsLast() });
      return L.send(res, 200, { ok: true });
    }
    const rc = await sql('SELECT code, exp, tries FROM reset_codes WHERE email=$1', ['sms:' + phone]); const c = rc[0];
    if (!c || new Date(c.exp) < new Date() || c.tries >= 5) return L.bad(res, 'code expired — request a new one', 400);
    if (!L.checkPass(String(b.code || '').trim(), c.code)) { await sql('UPDATE reset_codes SET tries=tries+1 WHERE email=$1', ['sms:' + phone]); return L.bad(res, 'wrong code', 400); }
    await sql('DELETE FROM reset_codes WHERE email=$1', ['sms:' + phone]);
    const ex = await sql("SELECT * FROM users WHERE phone=$1 AND status<>'deleted'", [phone]);
    if (ex[0]) return signedIn(res, sql, ex[0], { restored: true });
    const g = await currentGuest(sql, req);
    if (g) { const up = await sql("UPDATE users SET phone=$2, name=COALESCE($3,name), provider='phone' WHERE id=$1 RETURNING *", [g.id, phone, b.name || null]); return signedIn(res, sql, up[0], { linked: true }); }
    const { user } = await newUser(sql, { provider: 'phone', name: b.name || null, lang: b.lang || null });
    const up = await sql('UPDATE users SET phone=$2 WHERE id=$1 RETURNING *', [user.id, phone]);
    return signedIn(res, sql, up[0], { created: true });
  }
  /* sign-up code: POST {op:'regcode', email} → 6-digit code by email (needed by register whenever mail is configured) */
  if (op === 'regcode') {
    const email = String(b.email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return L.bad(res, 'invalid email');
    if (!L.hasMail()) return L.send(res, 501, { error: 'mail not configured' });
    const taken = await sql('SELECT id FROM users WHERE email=$1', [email]); if (taken[0]) return L.bad(res, 'email already registered', 409);
    if (!(await L.bump('mail:' + email, 'regcode', 5)) || !(await L.bump('mailip:' + L.ip(req), 'regcode', 20))) return L.bad(res, 'too many requests, try later', 429);
    const code = String(L.crypto.randomInt(100000, 1000000));
    await sql("INSERT INTO reset_codes (email, code, exp, tries) VALUES ($1,$2, now() + interval '15 minutes', 0) ON CONFLICT (email) DO UPDATE SET code=$2, exp=now() + interval '15 minutes', tries=0", ['reg:' + email, L.hashPass(code)]);
    const m = codeMail(code, 'reg'); const ok = await L.sendMail(email, m.subject, m.html, m.text);
    if (!ok) return L.send(res, 502, { error: 'could not send the email', detail: L.mailLast() });
    return L.send(res, 200, { ok: true });
  }
  if (op === 'forgot') {
    const email = String(b.email || '').trim().toLowerCase();
    if (!L.hasMail()) return L.send(res, 501, { error: 'mail not configured', hint: 'contact support to reset your password' });
    const r = await sql('SELECT id FROM users WHERE email=$1 AND status<>$2', [email, 'deleted']);
    if (r[0]) {
      if (!(await L.bump('mail:' + email, 'forgot', 5))) return L.bad(res, 'too many requests, try later', 429);
      const code = String(L.crypto.randomInt(100000, 1000000));
      await sql("INSERT INTO reset_codes (email, code, exp, tries) VALUES ($1,$2, now() + interval '15 minutes', 0) ON CONFLICT (email) DO UPDATE SET code=$2, exp=now() + interval '15 minutes', tries=0", [email, L.hashPass(code)]);
      const m = codeMail(code, 'reset'); await L.sendMail(email, m.subject, m.html, m.text);
    }
    return L.send(res, 200, { ok: true }); // same answer whether or not the email exists
  }
  if (op === 'reset') {
    const email = String(b.email || '').trim().toLowerCase(), pw = String(b.password || '');
    if (pw.length < 6) return L.bad(res, 'password must be at least 6 characters');
    const r = await sql('SELECT code, exp, tries FROM reset_codes WHERE email=$1', [email]); const c = r[0];
    if (!c || new Date(c.exp) < new Date() || c.tries >= 5) return L.bad(res, 'code expired — request a new one', 400);
    if (!L.checkPass(String(b.code || ''), c.code)) { await sql('UPDATE reset_codes SET tries=tries+1 WHERE email=$1', [email]); return L.bad(res, 'wrong code', 400); }
    await sql('DELETE FROM reset_codes WHERE email=$1', [email]);
    const u = await sql("UPDATE users SET pass=$2, tv=COALESCE(tv,0)+1, provider=CASE WHEN provider='guest' THEN 'email' ELSE provider END WHERE email=$1 RETURNING *", [email, L.hashPass(pw)]);
    if (!u[0]) return L.bad(res, 'no such account', 404);
    return signedIn(res, sql, u[0]);
  }

  if (op === 'password' || op === 'logout_all' || op === 'profile' || op === 'avatar') {
    const cur = await L.needActive(req, res); if (!cur) return;
    const r = await sql('SELECT * FROM users WHERE id=$1', [cur.uid]); const u = r[0];
    if (op === 'password') {
      const pw = String(b.password || ''); if (pw.length < 6) return L.bad(res, 'password must be at least 6 characters');
      if (u.pass && !L.checkPass(String(b.old || ''), u.pass)) return L.bad(res, 'current password is wrong', 401);
      const up = await sql('UPDATE users SET pass=$2, tv=COALESCE(tv,0)+1 WHERE id=$1 RETURNING *', [u.id, L.hashPass(pw)]);
      return signedIn(res, sql, up[0]);
    }
    if (op === 'logout_all') { const up = await sql('UPDATE users SET tv=COALESCE(tv,0)+1 WHERE id=$1 RETURNING *', [u.id]); return signedIn(res, sql, up[0]); }
    /* 2026-12-04 自定义头像：上传的小图（data:image，≤60KB）或模板编号 tpl:N；空 = 恢复默认 */
    if (op === 'avatar') { const v = b.avatar == null ? '' : String(b.avatar); if (v && !(/^tpl:\d{1,2}$/.test(v) || (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= 60000))) return L.bad(res, 'bad avatar'); const up = await sql('UPDATE users SET avatar=$2 WHERE id=$1 RETURNING *', [u.id, v || null]); return L.send(res, 200, { user: pubUser(up[0]) }); }
    /* 2026-12-06 老板：要能改创作者名字 ⇒ 改名后，已发布的作品和世界书上的作者名一起换 */
    if (op === 'profile') { const nm = String(b.name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24); if (b.creator === true && nm.length < 2) return L.bad(res, 'name too short'); if (nm && L.safety([nm]).length) return L.bad(res, 'name not allowed'); const up = await sql('UPDATE users SET name=$2 WHERE id=$1 RETURNING *', [u.id, nm || null]); let n = 0; if (nm) { try { n = (await sql('UPDATE works SET author_name=$2 WHERE author=$1 RETURNING id', [u.id, nm])).length; } catch (_) {} try { await sql("UPDATE events SET props = jsonb_set(props, '{author_name}', to_jsonb($2::text)) WHERE name='lorebook' AND props->>'author'=$1", [u.id, nm]); } catch (_) {} } return L.send(res, 200, { user: pubUser(up[0]), works: n }); }
  }

  const email = String(b.email || '').trim().toLowerCase(), pw = String(b.password || '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return L.bad(res, 'invalid email');
  if (pw.length < 6) return L.bad(res, 'password must be at least 6 characters');
  if (op === 'register') {
    const taken = await sql('SELECT id FROM users WHERE email=$1', [email]);
    if (taken[0]) return L.bad(res, 'email already registered', 409);
    if (L.hasMail()) { // email ownership check
      const rc = await sql('SELECT code, exp, tries FROM reset_codes WHERE email=$1', ['reg:' + email]); const c = rc[0];
      if (!b.code) return L.bad(res, 'verification code required', 428);
      if (!c || new Date(c.exp) < new Date() || c.tries >= 5) return L.bad(res, 'code expired — request a new one', 400);
      if (!L.checkPass(String(b.code).trim(), c.code)) { await sql('UPDATE reset_codes SET tries=tries+1 WHERE email=$1', ['reg:' + email]); return L.bad(res, 'wrong code', 400); }
      await sql('DELETE FROM reset_codes WHERE email=$1', ['reg:' + email]);
    }
    const g = await currentGuest(sql, req);
    if (g) { const up = await sql("UPDATE users SET email=$2, pass=$3, name=COALESCE($4,name), provider='email' WHERE id=$1 RETURNING *", [g.id, email, L.hashPass(pw), b.name || null]); return signedIn(res, sql, up[0], { linked: true }); }
    const { user } = await newUser(sql, { provider: 'email', email, pass: L.hashPass(pw), name: b.name || null });
    return signedIn(res, sql, user, { created: true });
  }
  if (op === 'login') {
    if (!(await L.bump('login:' + email, 'login', 30))) return L.bad(res, 'too many attempts, try later', 429);
    const r = await sql('SELECT * FROM users WHERE email=$1', [email]);
    if (!r[0] || !L.checkPass(pw, r[0].pass)) return L.bad(res, 'wrong email or password', 401);
    return signedIn(res, sql, r[0], { restored: true });
  }
  L.bad(res, 'unknown op');
});
