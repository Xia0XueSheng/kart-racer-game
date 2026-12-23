/**
 * Audio helpers for the kart engine and short race cues.
 * AudioContext starts only after the player interacts with the game.
 */
let audioContext = null;
let engineOscillator = null;

export function startAudio() {
  if (audioContext) return;
  try {
    audioContext = new AudioContext();
    engineOscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    engineOscillator.type = "sawtooth";
    engineOscillator.frequency.value = 58;
    volume.gain.value = 0.025;
    engineOscillator.connect(volume);
    volume.connect(audioContext.destination);
    engineOscillator.start();
  } catch {
    audioContext = null;
    engineOscillator = null;
  }
}

export function engine(speed) {
  if (!audioContext || !engineOscillator) return;
  engineOscillator.frequency.setTargetAtTime(
    48 + speed * 0.12,
    audioContext.currentTime,
    0.08,
  );
}

export function beep(frequency = 660) {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  oscillator.frequency.value = frequency;
  volume.gain.value = 0.07;
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start();
  volume.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.16,
  );
  oscillator.stop(audioContext.currentTime + 0.17);
}
