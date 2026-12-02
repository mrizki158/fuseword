// Tiny sounds, synthesized with the Web Audio API — no audio files to ship. A short
// two-note chime for a right fuse, a low buzz for a wrong one. Silent until the player
// has interacted with the page (the browser's rule, not ours).

let context = null;

function ac() {
  if (context === null) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function tone(freq, at, dur) {
  const ctx = ac();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + at);
  gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur + 0.05);
}

export function playCorrect() {
  tone(523.25, 0, 0.12);
  tone(783.99, 0.09, 0.18);
}

export function playWrong() {
  tone(196.0, 0, 0.22);
  tone(155.56, 0.08, 0.28);
}
