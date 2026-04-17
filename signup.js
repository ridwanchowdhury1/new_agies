// ═══════════════════════════════════════
//  AEGIS — SIGNUP CONTROLLER
// ═══════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name     = document.getElementById('name').value.trim();
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const msg      = document.getElementById('msg');
    const btn      = form.querySelector('button[type="submit"]') || form.querySelector('button');

    msg.className = 'msg';

    if (!name || !email || !password) return show('Please fill in all fields.', 'error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show('Enter a valid email address.', 'error');
    if (password.length < 6) return show('Password must be at least 6 characters.', 'error');

    btn.disabled = true;
    btn.textContent = 'Creating account…';

    await delay(800);

    localStorage.setItem('aegisUser', JSON.stringify({ name, email, password }));
    show('Account created! Redirecting…', 'success');

    setTimeout(() => window.location.href = 'dashboard.html', 1000);

    function show(text, type) {
      msg.textContent = text;
      msg.className   = 'msg ' + type;
    }
  });

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
});
