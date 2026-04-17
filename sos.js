// ═══════════════════════════════════════
//  AEGIS — SOS ENGINE
// ═══════════════════════════════════════

const sosBtn  = document.getElementById('sosBtn');
const stopBtn = document.getElementById('stopBtn');
const status  = document.getElementById('status');

let mediaRecorder, audioChunks = [], audioCtx, sirenOsc;

sosBtn.onclick = async () => {
  status.innerHTML = '<span style="color:var(--red)">Activating SOS…</span>';
  sosBtn.style.display  = 'none';
  stopBtn.style.display = 'inline-block';

  if (navigator.vibrate) navigator.vibrate([500, 300, 500]);
  startSiren();
  startRecording();

  navigator.geolocation.getCurrentPosition(pos => {
    const link = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
    status.innerHTML = `
      <div style="color:var(--green);font-weight:600;margin-bottom:8px;">📍 Location Acquired</div>
      <a href="${link}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:rgba(0,229,255,.1);border:1px solid rgba(0,229,255,.25);border-radius:8px;color:var(--cyan);font-size:.85rem;text-decoration:none;">
        <i class="fa-solid fa-location-dot"></i> Open on Map
      </a>
      <div style="margin-top:8px;font-size:.8rem;color:var(--text-3);">Alerts dispatched to contacts.</div>`;
    alertContacts(link);
  }, () => {
    status.innerHTML = '<span style="color:var(--amber)">Location unavailable — calling emergency services.</span>';
    window.open('tel:999');
  });
};

stopBtn.onclick = () => {
  stopSiren();
  if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
  sosBtn.style.display  = 'inline-flex';
  stopBtn.style.display = 'none';
  status.textContent    = 'System ready. Tap SOS to activate.';
};

function alertContacts(link) {
  const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
  contacts.forEach(c => window.open(`sms:${c.phone}?body=SOS ALERT! I need help. Location: ${link}`));
  window.open('tel:999');
}

function startSiren() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    sirenOsc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    sirenOsc.type = 'sawtooth';
    sirenOsc.frequency.value = 680;
    gain.gain.value = 0.18;
    sirenOsc.connect(gain);
    gain.connect(audioCtx.destination);
    sirenOsc.start();
    setInterval(() => { if (sirenOsc) sirenOsc.frequency.value = sirenOsc.frequency.value === 680 ? 920 : 680; }, 380);
  } catch(e) {}
}

function stopSiren() {
  try { if (sirenOsc) sirenOsc.stop(); if (audioCtx) audioCtx.close(); } catch(e) {}
  sirenOsc = null; audioCtx = null;
}

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `aegis-sos-${Date.now()}.webm`;
      a.click();
    };
    mediaRecorder.start();
  } catch(e) {}
}

// Shake to SOS
let lx, ly, lz;
window.addEventListener('devicemotion', e => {
  const a = e.accelerationIncludingGravity;
  if (!a) return;
  if (lx !== undefined) {
    const d = Math.abs(a.x-lx) + Math.abs(a.y-ly) + Math.abs(a.z-lz);
    if (d > 25 && sosBtn.style.display !== 'none') sosBtn.click();
  }
  lx = a.x; ly = a.y; lz = a.z;
});
