// ═══════════════════════════════════════
//  AEGIS — VOICE SOS ENGINE
// ═══════════════════════════════════════

const startBtn = document.getElementById('start');
const stopBtn  = document.getElementById('stop');
const status   = document.getElementById('status');

let recognition;

function initVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    status.textContent = 'Voice recognition not supported in this browser.';
    return;
  }

  recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = e => {
    let transcript = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      transcript += e.results[i][0].transcript;
    }
    transcript = transcript.toLowerCase().trim();
    status.textContent = `Heard: "${transcript}"`;

    const triggers = ['help', 'sos', 'save me', 'emergency', 'danger', 'call police'];
    if (triggers.some(t => transcript.includes(t))) {
      triggerSOS(transcript);
    }
  };

  recognition.onerror = e => {
    status.textContent = `Error: ${e.error}. Try again.`;
  };

  recognition.onend = () => {
    // Auto-restart if not manually stopped
    if (recognition._active) recognition.start();
  };

  recognition._active = true;
  recognition.start();
  status.textContent = 'Listening… Say "help", "SOS", or "emergency"';
}

function triggerSOS(trigger) {
  status.innerHTML = '<span style="color:var(--red); font-weight:600;">SOS TRIGGERED!</span>';
  if (navigator.vibrate) navigator.vibrate([500, 300, 500, 300, 500]);

  navigator.geolocation.getCurrentPosition(pos => {
    const link = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.forEach(c => window.open(`sms:${c.phone}?body=VOICE SOS TRIGGERED by "${trigger}". Location: ${link}`));
    window.open('tel:999');
    status.innerHTML = `<span style="color:var(--green);">Alerts sent. Location: <a href="${link}" target="_blank" style="color:var(--cyan);">View Map</a></span>`;
  }, () => {
    window.open('tel:999');
  });
}

startBtn.onclick = () => {
  initVoice();
  startBtn.disabled = true;
  startBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Listening…';
};

stopBtn.onclick = () => {
  if (recognition) {
    recognition._active = false;
    recognition.stop();
  }
  status.textContent = 'Stopped.';
  startBtn.disabled = false;
  startBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Listening';
};
