// The Opening Move newsletter, double opt-in (27 Nov 2026).
// POST /api/newsletter { email, source, website (honeypot) } -> stores the address as pending and emails a confirm link.
// GET  /api/newsletter?confirm=<token>     -> confirmed, then /newsletter?s=confirmed
// GET  /api/newsletter?unsubscribe=<token> -> unsubscribed, then /newsletter?s=unsubscribed
// Answers { ok, status }: 'check-email' (confirmation sent), 'saved' (sending not switched on yet: stored as pending and
// confirmed by email once it is), 'subscribed' (already confirmed). Same answer whether or not the address existed.
import { sendEmail, emailReady, layout } from '../_shared/email.js';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
const RESEND_MS = 10 * 60 * 1000;

export function confirmEmail(origin, row) {
  const url = `${origin}/api/newsletter?confirm=${row.confirm_token}`;
  return {
    to: row.email,
    subject: 'Confirm your subscription to The Opening Move',
    html: layout({
      heading: 'One click to confirm',
      body: '<p style="margin:0">You asked for <b>The Opening Move</b> from Gambit: one negotiation move a week, in two minutes, with the words to use. Confirm your email and you\'re in.</p>',
      button: 'Confirm my subscription', url,
      footer: 'Didn\'t sign up? Ignore this email and you won\'t hear from us. ',
    }),
    text: `Confirm your subscription to The Opening Move from Gambit:\n${url}\n\nDidn't sign up? Ignore this email and you won't hear from us.`,
  };
}

export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch { return json(400, { error: 'Something went wrong sending the form. Try again.' }); }
  if (String(d.website || '').trim()) return json(200, { ok: true, status: 'check-email' });
  const email = String(d.email || '').trim().toLowerCase().slice(0, 254);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(400, { error: 'Enter an email address like name@example.com.' });
  const source = String(d.source || '').replace(/[^a-z0-9:/_-]/gi, '').slice(0, 80) || null;
  const now = new Date();

  let row = await env.DB.prepare('SELECT * FROM newsletter WHERE email = ?1').bind(email).first();
  if (row && row.status === 'confirmed') return json(200, { ok: true, status: 'subscribed' });
  if (!row) {
    await env.DB.prepare(`INSERT INTO newsletter (email, status, confirm_token, unsub_token, source, created_at) VALUES (?1, 'pending', ?2, ?3, ?4, ?5)
      ON CONFLICT(email) DO NOTHING`).bind(email, token(), token(), source, now.toISOString()).run();
    row = await env.DB.prepare('SELECT * FROM newsletter WHERE email = ?1').bind(email).first();
  } else if (row.status === 'unsubscribed') {
    await env.DB.prepare("UPDATE newsletter SET status = 'pending', unsubscribed_at = NULL WHERE email = ?1").bind(email).run();
  }
  if (!emailReady(env)) return json(200, { ok: true, status: 'saved' });
  if (row.confirm_sent_at && now - Date.parse(row.confirm_sent_at) < RESEND_MS) return json(200, { ok: true, status: 'check-email' });
  try {
    await sendEmail(env, confirmEmail(new URL(request.url).origin, row));
  } catch (e) {
    console.error(`newsletter confirm email failed: ${e.message}`);
    return json(200, { ok: true, status: 'saved' });   // kept as pending; the backlog script confirms it later
  }
  await env.DB.prepare('UPDATE newsletter SET confirm_sent_at = ?2 WHERE email = ?1').bind(email, now.toISOString()).run();
  return json(200, { ok: true, status: 'check-email' });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url), now = new Date().toISOString();
  const c = url.searchParams.get('confirm'), u = url.searchParams.get('unsubscribe');
  const back = s => Response.redirect(`${url.origin}/newsletter?s=${s}`, 303);
  if (c && /^[a-f0-9]{48}$/.test(c)) {
    const r = await env.DB.prepare("UPDATE newsletter SET status = 'confirmed', confirmed_at = COALESCE(confirmed_at, ?2) WHERE confirm_token = ?1 AND status != 'unsubscribed'").bind(c, now).run();
    return back(r.meta && r.meta.changes ? 'confirmed' : 'invalid');
  }
  if (u && /^[a-f0-9]{48}$/.test(u)) {
    await env.DB.prepare("UPDATE newsletter SET status = 'unsubscribed', unsubscribed_at = ?2 WHERE unsub_token = ?1").bind(u, now).run();
    return back('unsubscribed');
  }
  return back('invalid');
}
