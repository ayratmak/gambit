// Sends one email from Gambit through Cloudflare Email Sending (REST API).
// Needs two Pages secrets, CF_ACCOUNT_ID and CF_EMAIL_TOKEN (an API token with Email Sending: Send), and gambitschool.com
// onboarded in the Cloudflare dashboard (Email > Email Sending). Until both exist emailReady() is false and the newsletter
// stores sign-ups as pending; run `node tools/newsletter-backlog.mjs --send` once sending works to confirm them.
export const FROM = 'Gambit <hello@gambitschool.com>';
export const emailReady = env => !!(env.CF_ACCOUNT_ID && env.CF_EMAIL_TOKEN);

export async function sendEmail(env, { to, subject, html, text }) {
  if (!emailReady(env)) throw new Error('email not configured');
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.CF_EMAIL_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to, subject, html, text }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.success === false) throw new Error(`email send failed: ${(j.errors && j.errors[0] && j.errors[0].message) || r.status}`);
  return j;
}

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// A plain single-button email in the site's look (white, serif heading, cobalt button). Body is our own HTML, never user input.
export function layout({ heading, body, button, url, footer }) {
  return `<!doctype html><html><body style="margin:0;background:#FFFFFF;font-family:Helvetica,Arial,sans-serif;color:#0C0C0D">
<div style="max-width:520px;margin:0 auto;padding:40px 24px">
<div style="font-weight:600;font-size:15px;margin-bottom:28px">Gambit</div>
<h1 style="font-family:Georgia,serif;font-weight:400;font-size:30px;letter-spacing:-.02em;margin:0 0 14px">${heading}</h1>
<div style="font-size:16px;line-height:1.55;color:#3B3B3B">${body}</div>
${button ? `<p style="margin:28px 0"><a href="${esc(url)}" style="display:inline-block;background:#2340E8;color:#fff;text-decoration:none;padding:14px 24px;border-radius:999px;font-size:15px">${button}</a></p>
<p style="font-size:13px;color:#8A8A86">Or paste this link into your browser:<br><span style="word-break:break-all">${esc(url)}</span></p>` : ''}
<p style="font-size:12px;color:#8A8A86;margin-top:36px">${footer || ''}Gambit is run by Origin Collective Limited, company no. 16566341, 124-128 City Road, London EC1V 2NX.</p>
</div></body></html>`;
}
