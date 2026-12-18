'use client';

export type SoundKind = 'tick' | 'pop' | 'confirm' | 'toggle';

const MIN_INTERVAL_MS: Record<SoundKind, number> = {
  tick: 45,
  pop: 45,
  confirm: 80,
  toggle: 60,
};

const MAX_CONCURRENT_VOICES = 4;

let sharedAudioCtx: AudioContext | null = null;
let activeVoices = 0;
const lastPlayedAt: Partial<Record<SoundKind, number>> = {};

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) return null;

  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function playMicroSound(kind: SoundKind): boolean {
  const nowMs = Date.now();
  const prevMs = lastPlayedAt[kind] ?? 0;
  if (nowMs - prevMs < MIN_INTERVAL_MS[kind]) {
    return false;
  }

  if (activeVoices >= MAX_CONCURRENT_VOICES) {
    return false;
  }

  const ctx = getAudioContext();
  if (!ctx) return false;

  // A suspended context (autoplay policy) never fires onended, so scheduling
  // here would hold a voice slot forever. Ask to resume and skip this sound.
  if (ctx.state !== 'running') {
    ctx.resume().catch(() => {});
    return false;
  }

  lastPlayedAt[kind] = nowMs;

  let voiceAcquired = false;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    activeVoices += 1;
    voiceAcquired = true;
    let cleanedUp = false;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      activeVoices = Math.max(0, activeVoices - 1);
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore nodes already detached by browser GC
      }
    };
    osc.onended = cleanup;

    switch (kind) {
      case 'tick': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.024);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
        osc.start(now);
        osc.stop(now + 0.03);
        break;
      }
      case 'pop': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.045);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
        break;
      }
      case 'confirm': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.05);
        gain.gain.setValueAtTime(0.036, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
        break;
      }
      case 'toggle': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.04);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
        break;
      }
    }
    return true;
  } catch {
    if (voiceAcquired) {
      activeVoices = Math.max(0, activeVoices - 1);
    }
    return false;
  }
}

export function resetSoundEngineForTest(): void {
  sharedAudioCtx = null;
  activeVoices = 0;
  for (const key of Object.keys(lastPlayedAt) as SoundKind[]) {
    delete lastPlayedAt[key];
  }
}
