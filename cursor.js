// ═══════════════════════════════════════
//  AEGIS — PRECISION CURSOR
// ═══════════════════════════════════════

(function () {
  const dot     = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  if (!dot || !outline) return;

  let mx = 0, my = 0;
  let ox = 0, oy = 0;

  // Dot follows exactly
  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  // Outline lags slightly
  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateOutline() {
    ox = lerp(ox, mx, 0.14);
    oy = lerp(oy, my, 0.14);
    outline.style.left = ox + 'px';
    outline.style.top  = oy + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Grow on interactive elements
  const interactives = 'a, button, .dash-card, .feature-card, .type-btn, .alert-type-btn, input, textarea, .quick-chip, .cmd-chip, .cta-card';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) {
      outline.style.width       = '50px';
      outline.style.height      = '50px';
      outline.style.borderColor = 'rgba(0,229,255,0.8)';
      dot.style.opacity         = '0';
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) {
      outline.style.width       = '32px';
      outline.style.height      = '32px';
      outline.style.borderColor = 'rgba(0,229,255,0.4)';
      dot.style.opacity         = '1';
    }
  });

  // Click burst
  window.addEventListener('click', () => {
    outline.style.transform = 'translate(-50%, -50%) scale(1.6)';
    outline.style.opacity   = '0.4';
    setTimeout(() => {
      outline.style.transform = 'translate(-50%, -50%) scale(1)';
      outline.style.opacity   = '1';
    }, 200);
  });

  // Hide on touch devices
  if ('ontouchstart' in window) {
    dot.style.display     = 'none';
    outline.style.display = 'none';
  }
})();
