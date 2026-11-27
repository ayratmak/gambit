/* The Opening Move sign-up: any <form data-newsletter data-source="..."> with an email input and a hidden "website" honeypot. */
(function () {
  var MSG = {
    'check-email': 'Check your inbox and click the link to confirm.',
    'saved': "You're on the list. We'll email you a link to confirm.",
    'subscribed': "You're already subscribed. See you in your inbox."
  };
  document.querySelectorAll('form[data-newsletter]').forEach(function (f) {
    var out = f.querySelector('[data-nl-msg]');
    if (!out) { out = document.createElement('p'); out.setAttribute('data-nl-msg', ''); out.setAttribute('role', 'status'); out.className = 'nl-msg'; f.appendChild(out); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = f.querySelector('button'), email = f.querySelector('input[name="email"]'), hp = f.querySelector('input[name="website"]');
      if (btn) btn.disabled = true; out.textContent = 'Signing you up…';
      fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email ? email.value : '', website: hp ? hp.value : '', source: f.getAttribute('data-source') || location.pathname }) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (!x.ok) { out.textContent = x.j.error || 'Something went wrong. Try again.'; if (btn) btn.disabled = false; return; }
          out.textContent = MSG[x.j.status] || MSG.saved; f.classList.add('nl-done'); if (email) email.value = '';
        })
        .catch(function () { out.textContent = 'Something went wrong. Try again.'; if (btn) btn.disabled = false; });
    });
  });
})();
