// Sends the confirmation email to everyone who signed up for The Opening Move before email sending was switched on
// (newsletter.status = 'pending' and confirm_sent_at IS NULL). Run once, after CF_ACCOUNT_ID + CF_EMAIL_TOKEN are set:
//   node tools/newsletter-backlog.mjs          (dry run: lists who would get it)
//   node tools/newsletter-backlog.mjs --send   (posts each address to the live /api/newsletter, which sends the email)
import { execFileSync } from 'node:child_process';

const out = execFileSync('npx', ['wrangler@3', 'd1', 'execute', 'gambit', '--remote', '--json', '--command',
  "SELECT email FROM newsletter WHERE status = 'pending' AND confirm_sent_at IS NULL ORDER BY created_at"], { encoding: 'utf8' });
const emails = JSON.parse(out)[0].results.map(r => r.email);
console.log(`${emails.length} pending without a confirmation email`);
if (!process.argv.includes('--send')) { emails.forEach(e => console.log('  ' + e)); process.exit(0); }
for (const email of emails) {
  const r = await fetch('https://gambitschool.com/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, source: 'backlog' }) });
  const j = await r.json().catch(() => ({}));
  console.log(email, r.status, j.status || j.error);
  if (j.status === 'saved') { console.log('Email sending is still off on the live site: stopping.'); break; }
  await new Promise(res => setTimeout(res, 1500));
}
