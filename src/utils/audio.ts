let audioCtx: AudioContext | null = null;
let mutedState = false;

const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];

export function setAudioMuted(muted: boolean): void {
  mutedState = muted;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech cancellation errors
    }
  }
}

export function isAudioMuted(): boolean {
  return mutedState;
}

function getContext(): AudioContext | null {
  if (mutedState || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  startTimeOffset = 0,
  gainPeak = 0.14,
  endFreq?: number
): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + startTimeOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playButton(): void {
  playTone(540, 0.08, 'triangle', 0, 0.09, 680);
}

export function playPop(countIndex = 0): void {
  const base = PENTATONIC_HZ[countIndex % PENTATONIC_HZ.length];
  playTone(base * 0.85, 0.14, 'sine', 0, 0.14, base * 1.15);
  playTone(base * 2, 0.09, 'triangle', 0.02, 0.05);
}

export function playHint(): void {
  playTone(880, 0.18, 'sine', 0, 0.1);
  playTone(1174.66, 0.25, 'sine', 0.09, 0.1);
}

export function playCorrect(): void {
  playTone(523.25, 0.16, 'triangle', 0, 0.13);
  playTone(659.25, 0.16, 'triangle', 0.08, 0.13);
  playTone(783.99, 0.2, 'triangle', 0.16, 0.14);
  playTone(1046.5, 0.34, 'sine', 0.24, 0.15);
}

export function playWrong(): void {
  playTone(300, 0.18, 'sine', 0, 0.1, 240);
  playTone(235, 0.22, 'sine', 0.11, 0.08, 200);
}

export function playTrainWhistle(): void {
  // Cute double-note wooden toy steam whistle
  playTone(587.33, 0.24, 'triangle', 0, 0.11);
  playTone(783.99, 0.24, 'sine', 0, 0.08);
  playTone(587.33, 0.32, 'triangle', 0.28, 0.11);
  playTone(783.99, 0.32, 'sine', 0.28, 0.08);
}

export function playCelebration(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
  const offsets = [0, 0.09, 0.18, 0.28, 0.42, 0.52, 0.62];
  notes.forEach((hz, i) => {
    playTone(hz, i === notes.length - 1 ? 0.5 : 0.18, 'triangle', offsets[i], 0.12);
  });
}

export function playStickerBounce(): void {
  playTone(440, 0.14, 'sine', 0, 0.12, 820);
  playTone(987.77, 0.18, 'triangle', 0.08, 0.08, 1244);
}

export function speakIndonesian(text: string): void {
  if (mutedState || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 0.94;
    utter.pitch = 1.18;
    utter.volume = 0.85;
    window.speechSynthesis.speak(utter);
  } catch {
    // Gracefully skip if browser restricts speech synthesis
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}
