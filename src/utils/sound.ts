let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.12,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sfx = {
  select(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.07, 'triangle', 0.08);
  },
  correct(enabled: boolean, streak = 1) {
    if (!enabled) return;
    const pitchBoost = Math.min(streak - 1, 5) * 35;
    playTone(523.25 + pitchBoost, 0.12, 'sine', 0.11, 0);
    playTone(659.25 + pitchBoost, 0.15, 'sine', 0.12, 0.07);
    if (streak >= 3) {
      playTone(783.99 + pitchBoost, 0.22, 'triangle', 0.12, 0.14);
    }
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(210, 0.14, 'sawtooth', 0.07, 0);
    playTone(165, 0.18, 'sawtooth', 0.07, 0.09);
  },
  swipe(enabled: boolean) {
    if (!enabled) return;
    playTone(360, 0.06, 'sine', 0.05);
  },
  victory(enabled: boolean) {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      playTone(freq, 0.22, 'triangle', 0.12, idx * 0.09);
    });
  },
};
