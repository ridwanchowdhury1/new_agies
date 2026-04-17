// ═══════════════════════════════════════════════
//  AEGIS — GLOBAL UTILITIES  (aegis.js)
//  Auto-loaded by all pages
// ═══════════════════════════════════════════════

// ── TOAST ─────────────────────────────────────
window.toast = function(msg, type = 'success', duration = 2600) {
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'error' ? ' error' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.animation = 'none';
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(10px)';
    t.style.transition = 'opacity 0.2s, transform 0.2s';
    setTimeout(() => t.remove(), 250);
  }, duration);
};

// ── KEYBOARD SHORTCUTS ────────────────────────
document.addEventListener('keydown', e => {
  // ESC → dashboard (not on login/signup/index)
  const page = location.pathname.split('/').pop();
  const noNav = ['index.html', 'login.html', 'signup.html', ''];
  if (e.key === 'Escape' && !noNav.includes(page)) {
    window.location.href = 'dashboard.html';
  }
  // Ctrl/Cmd + K → focus first input
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    const inp = document.querySelector('input:not([type="hidden"]):not([type="checkbox"])');
    if (inp) { e.preventDefault(); inp.focus(); }
  }
});

// ── AUTH GUARD ────────────────────────────────
(function() {
  const page = location.pathname.split('/').pop();
  const publicPages = ['index.html', 'login.html', 'signup.html', '404.html', ''];
  if (publicPages.includes(page)) return;

  const user = localStorage.getItem('aegisUser');
  if (!user) window.location.href = 'login.html';
})();

// ── ONLINE/OFFLINE BANNER ─────────────────────
window.addEventListener('offline', () => {
  toast('You are offline — SOS alerts may be delayed', 'error', 4000);
});

window.addEventListener('online', () => {
  toast('Back online — all systems restored', 'success', 2500);
});

// ── ACTIVE NAV LINK ───────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('.navbar a, .navbar .btn-nav').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href === page) {
      a.style.color = 'var(--cyan)';
      a.style.fontWeight = '600';
    }
  });
});

// ── REGISTER SERVICE WORKER ───────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
