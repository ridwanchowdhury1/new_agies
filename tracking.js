// ═══════════════════════════════════════
//  AEGIS — LIVE TRACKING ENGINE
// ═══════════════════════════════════════

const mapDiv   = document.getElementById('map');
const statusEl = document.getElementById('status');

let watchId;

function startTracking() {
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = 'Geolocation not supported.';
    return;
  }

  watchId = navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const acc = Math.round(pos.coords.accuracy);

      if (statusEl) statusEl.textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)} (±${acc}m)`;

      if (mapDiv) {
        mapDiv.innerHTML = `
          <iframe
            width="100%" height="100%"
            style="border:0; filter:grayscale(0.2) brightness(0.85);"
            src="https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed"
            allowfullscreen>
          </iframe>`;
      }
    },
    err => {
      if (statusEl) statusEl.textContent = `Location error: ${err.message}`;
    },
    { enableHighAccuracy: true, maximumAge: 5000 }
  );
}

function stopTracking() {
  if (watchId) navigator.geolocation.clearWatch(watchId);
  if (statusEl) statusEl.textContent = 'Tracking stopped.';
}

// Auto-start
startTracking();
