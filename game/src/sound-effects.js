// Synthesized sound effects with WebAudio — no audio files, no network.
let audioContext = null;

function ensureAudioContext() {
  if (!audioContext) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioContext = new AC();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(freq, startDelay, duration, type = 'sine', gain = 0.16) {
  const ac = ensureAudioContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + startDelay;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function playFoundDifferenceSound(foundCount) {
  const base = 620 + foundCount * 45;
  playTone(base, 0, 0.16, 'triangle', 0.2);
  playTone(base * 1.5, 0.09, 0.22, 'triangle', 0.18);
}

export function playMistakeSound() {
  playTone(190, 0, 0.2, 'sawtooth', 0.07);
  playTone(150, 0.1, 0.24, 'sawtooth', 0.06);
}

export function playHintSound() {
  playTone(880, 0, 0.14, 'sine', 0.14);
  playTone(1174, 0.12, 0.2, 'sine', 0.12);
}

export function playWinFanfareSound() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => playTone(f, i * 0.13, 0.3, 'triangle', 0.18));
}

export function playClickSound() {
  playTone(440, 0, 0.07, 'triangle', 0.08);
}
