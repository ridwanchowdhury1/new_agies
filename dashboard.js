// ═══════════════════════════════════════
//  AEGIS — DASHBOARD CONTROLLER
// ═══════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('aegisUser'));
  if (!user) { window.location.href = 'login.html'; return; }

  // Populate user chip if elements exist (legacy dashboard support)
  const nameEl  = document.getElementById('userName');
  const emailEl = document.getElementById('userEmail');
  if (nameEl)  nameEl.textContent  = user.name;
  if (emailEl) emailEl.textContent = user.email;

  // Logout
  const logoutBtn = document.getElementById('logoutBtn') || document.querySelector('.logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', e => {
      e.preventDefault();
      localStorage.removeItem('aegisUser');
      window.location.href = 'login.html';
    });
  }
});
