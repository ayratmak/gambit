// The Opening Move sign-up band, shared by the page builders (track pages, guides). Needs /assets/app.css and /assets/newsletter.js.
module.exports = (source, opts = {}) => `<section class="nl-band" aria-labelledby="nl-${source}"><div class="wrap nl-in">
  <div><span class="mono">The Opening Move · free weekly email</span><h2 id="nl-${source}">${opts.heading || 'Get one negotiation move a week'}</h2>
  <p>${opts.text || 'A two-minute email with one tactic that works, the exact words to use, and when it backfires. For pay rises, prices, contracts and everything in between.'}</p></div>
  <form class="nl-form" data-newsletter data-source="${source}" novalidate>
    <input type="email" name="email" placeholder="you@example.com" autocomplete="email" aria-label="Your email address" required>
    <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn solid" type="submit">Subscribe free</button>
    <p class="fine">One email a week. Unsubscribe with one click.</p>
  </form>
</div></section>`;
