// ═══════════════════════════════════════
//  AEGIS — LOGIN CONTROLLER
// ═══════════════════════════════════════

// login.html uses inline JS, but this file is kept for compatibility
// with any page that might src this file.

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (!form) return; // handled inline

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const msg      = document.getElementById('msg');
    const btn      = form.querySelector('button[type="submit"]') || form.querySelector('button');

    if (!email || !password) return show('Fill all fields.', 'error');

    const user = JSON.parse(localStorage.getItem('aegisUser'));
    if (!user) return show('No account found. Please sign up.', 'error');

    btn.disabled = true;
    btn.textContent = 'Signing in…';

    await delay(700);

    if (user.email === email && user.password === password) {
      show('Login successful!', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 900);
    } else {
      show('Invalid email or password.', 'error');
      btn.disabled = false;
      btn.textContent = 'Login';
    }

    function show(text, type) {
      msg.textContent = text;
      msg.className = 'msg ' + type;
    }
  });

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
});
