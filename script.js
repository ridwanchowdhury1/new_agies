// ═══════════════════════════════════════
//  AEGIS — LANDING PAGE SCRIPTS
// ═══════════════════════════════════════

// Typewriter effect (used by index.html)
(function () {
  const el = document.getElementById('type');
  if (!el) return;

  const texts = [
    'the real world.',
    'every situation.',
    'everyone you love.',
    "life's unknowns."
  ];

  let i = 0, j = 0, deleting = false;

  function tick() {
    const cur = texts[i];
    el.textContent = cur.substring(0, j);

    if (!deleting) {
      j++;
      if (j > cur.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
    } else {
      j--;
      if (j < 0) {
        deleting = false;
        j = 0;
        i = (i + 1) % texts.length;
      }
    }
    setTimeout(tick, deleting ? 36 : 72);
  }

  tick();
})();
