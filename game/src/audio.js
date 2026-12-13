// Procedural WebAudio: sword clangs, bow twangs, heal chimes, fanfares. No audio files.
let ctx = null;
export function ensureAudio(enabled) {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch (e) { return null; }
}
function tone(freq, dur, type, gain, slideTo) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator(); const g = ctx.createGain();
  osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain || 0.08, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ctx.destination); osc.start(t); osc.stop(t + dur);
}
export const sfx = {
  select() { tone(660, 0.07, 'triangle', 0.05); },
  move() { tone(330, 0.12, 'sine', 0.04, 440); },
  sword() { tone(1400, 0.16, 'square', 0.03, 500); tone(220, 0.1, 'triangle', 0.06); },
  bow() { tone(900, 0.14, 'sawtooth', 0.025, 300); },
  magic() { tone(520, 0.3, 'sine', 0.06, 1040); tone(780, 0.3, 'triangle', 0.04, 1560); },
  heal() { [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'sine', 0.05), i * 90)); },
  miss() { tone(300, 0.14, 'sine', 0.04, 180); },
  crit() { tone(180, 0.3, 'square', 0.07, 60); tone(1560, 0.2, 'triangle', 0.05); },
  coin() { tone(1320, 0.09, 'square', 0.03); setTimeout(() => tone(1760, 0.14, 'square', 0.03), 70); },
  level() { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 0.2, 'triangle', 0.06), i * 100)); },
  victory() { [392, 523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.34, 'triangle', 0.07), i * 140)); },
  defeat() { [392, 370, 349, 311].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'sine', 0.06), i * 180)); },
  turn() { tone(494, 0.12, 'triangle', 0.05); setTimeout(() => tone(740, 0.16, 'triangle', 0.05), 110); },
};
