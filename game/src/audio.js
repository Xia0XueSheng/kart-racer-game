/**
 * audio: Small WebAudio engine tone and race sound effects.
 */
let ctx, osc, gain;
export function startAudio() {
  if (ctx) return;
  try {
    ctx = new AudioContext();
    osc = ctx.createOscillator();
    gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = 58;
    gain.gain.value = 0.025;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
  } catch {}
}
export function engine(speed) {
  if (osc)
    osc.frequency.setTargetAtTime(48 + speed * 0.12, ctx.currentTime, 0.08);
}
export function beep(freq = 660) {
  if (!ctx) return;
  let o = ctx.createOscillator(),
    g = ctx.createGain();
  o.frequency.value = freq;
  g.gain.value = 0.07;
  o.connect(g).connect(ctx.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
  o.stop(ctx.currentTime + 0.17);
}
