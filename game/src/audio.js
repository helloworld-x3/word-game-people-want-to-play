// audio.js — small sounds made with the WebAudio oscillator, no audio files: a soft tick
// when a letter is bought, a two-note chime when a word sells, a low buzz for a word the
// house refuses, and the closing bell. Everything is guarded: a browser that refuses an
// AudioContext simply stays silent and the game plays on.

let context = null;

function audioContext() {
  if (context) {
    if (context.state === 'suspended') context.resume();
    return context;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    context = new AC();
  } catch {
    context = null;
  }
  return context;
}

function tone(freq, delay, duration, type = 'triangle', volume = 0.07) {
  const ac = audioContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const start = ac.currentTime + delay;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sfx = {
  buy() { tone(620, 0, 0.07); },
  giveBack() { tone(340, 0, 0.06); },
  refuse() { tone(130, 0, 0.16, 'sawtooth', 0.045); },
  sell() { tone(523, 0, 0.09); tone(784, 0.09, 0.14); },
  refresh() { tone(440, 0, 0.05, 'square', 0.04); tone(560, 0.05, 0.05, 'square', 0.04); },
  bell() { tone(880, 0, 0.5, 'sine', 0.09); tone(880, 0.55, 0.8, 'sine', 0.07); },
  win() { tone(523, 0.15, 0.12); tone(659, 0.3, 0.12); tone(784, 0.45, 0.22); },
};
