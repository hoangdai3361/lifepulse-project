// Experimental, fully reversible Death Animation audio player
// Plays the uploaded Bach Toccata and Fugue in D Minor recording
// (`/assets/aistudio/1204__1__2__9e8e32fe.mp4`) via Web Audio decoded buffer
// with seamless HTMLAudioElement fallback and resilient preload.

import { fetchWithRetry } from './network';

const DEATH_SFX_MP4_URL = '/assets/aistudio/1204__1__2__9e8e32fe.mp4';
const DEATH_SFX_GAIN = 0.95;

let sharedAudioContext: AudioContext | null = null;
let cachedBytes: ArrayBuffer | null = null;
let cachedBlobUrl: string | null = null;
let bytesFetchPromise: Promise<ArrayBuffer | null> | null = null;
let cachedAudioBuffer: AudioBuffer | null = null;
let bufferDecodePromise: Promise<AudioBuffer | null> | null = null;

let activeBufferSource: AudioBufferSourceNode | null = null;
let activeBufferGain: GainNode | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let playbackToken = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (sharedAudioContext && sharedAudioContext.state !== 'closed') {
    return sharedAudioContext;
  }
  const AudioCtxCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtxCtor) return null;
  try {
    sharedAudioContext = new AudioCtxCtor();
    return sharedAudioContext;
  } catch {
    return null;
  }
}

function fetchDeathAudioBytes(): Promise<ArrayBuffer | null> {
  if (cachedBytes) {
    return Promise.resolve(cachedBytes);
  }
  if (!bytesFetchPromise) {
    bytesFetchPromise = fetchWithRetry(
      DEATH_SFX_MP4_URL,
      { credentials: 'same-origin' },
      { timeoutMs: 12_000, maxAttempts: 4, baseDelayMs: 300 }
    )
      .then(async (res) => {
        if (!res.ok) return null;
        const buf = await res.arrayBuffer();
        if (!buf || buf.byteLength === 0) return null;
        cachedBytes = buf;
        if (!cachedBlobUrl && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
          try {
            cachedBlobUrl = URL.createObjectURL(new Blob([buf], { type: 'video/mp4' }));
          } catch {
            // ignore blob creation failure
          }
        }
        return buf;
      })
      .catch(() => {
        bytesFetchPromise = null;
        return null;
      });
  }
  return bytesFetchPromise;
}

function ensureDecodedAudioBuffer(ctx: AudioContext): Promise<AudioBuffer | null> {
  if (cachedAudioBuffer) {
    return Promise.resolve(cachedAudioBuffer);
  }
  if (!bufferDecodePromise) {
    bufferDecodePromise = fetchDeathAudioBytes()
      .then(async (bytes) => {
        if (!bytes) return null;
        try {
          const decoded = await ctx.decodeAudioData(bytes.slice(0));
          cachedAudioBuffer = decoded;
          return decoded;
        } catch {
          return null;
        }
      })
      .finally(() => {
        if (!cachedAudioBuffer) {
          bufferDecodePromise = null;
        }
      });
  }
  return bufferDecodePromise;
}

function stopActivePlayback(): void {
  const source = activeBufferSource;
  const gain = activeBufferGain;
  activeBufferSource = null;
  activeBufferGain = null;

  if (source) {
    try {
      const ctx = sharedAudioContext;
      if (ctx && gain && ctx.state === 'running') {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        source.stop(now + 0.06);
      } else {
        source.stop();
      }
    } catch {
      // ignore already stopped source
    }
    try {
      source.disconnect();
    } catch {
      // ignore
    }
  }

  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore playback cleanup failures
    }
    activeAudioEl = null;
  }
}

export function stopExperimentalDeathToccata(): void {
  playbackToken += 1;
  stopActivePlayback();
}

function playHtmlAudioFallback(token: number): void {
  if (token !== playbackToken || typeof Audio === 'undefined') return;
  try {
    const src = cachedBlobUrl ?? DEATH_SFX_MP4_URL;
    const audio = new Audio(src);
    audio.volume = 1.0;
    audio.muted = false;
    activeAudioEl = audio;
    audio.onended = () => {
      if (activeAudioEl === audio) {
        activeAudioEl = null;
      }
    };
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (activeAudioEl === audio) {
          activeAudioEl = null;
        }
      });
    }
  } catch {
    activeAudioEl = null;
  }
}

function playDecodedBuffer(ctx: AudioContext, buffer: AudioBuffer, token: number): void {
  if (token !== playbackToken) return;
  stopActivePlayback();

  const startSource = () => {
    if (token !== playbackToken) return;
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.setValueAtTime(DEATH_SFX_GAIN, ctx.currentTime);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.onended = () => {
        if (activeBufferSource === source) {
          activeBufferSource = null;
          activeBufferGain = null;
        }
        try {
          source.disconnect();
          gain.disconnect();
        } catch {
          // ignore
        }
      };
      activeBufferSource = source;
      activeBufferGain = gain;
      source.start(0);
    } catch {
      playHtmlAudioFallback(token);
    }
  };

  if (ctx.state === 'suspended') {
    ctx
      .resume()
      .then(startSource)
      .catch(() => playHtmlAudioFallback(token));
  } else {
    startSource();
  }
}

export function playExperimentalDeathToccata(isMuted = false): void {
  stopExperimentalDeathToccata();
  if (isMuted || typeof window === 'undefined') return;

  const token = playbackToken;
  const ctx = getAudioContext();

  if (ctx) {
    if (cachedAudioBuffer) {
      playDecodedBuffer(ctx, cachedAudioBuffer, token);
      return;
    }
    void ensureDecodedAudioBuffer(ctx).then((buffer) => {
      if (token !== playbackToken) return;
      if (buffer) {
        playDecodedBuffer(ctx, buffer, token);
      } else {
        playHtmlAudioFallback(token);
      }
    });
    return;
  }

  playHtmlAudioFallback(token);
}

// Preload MP4 audio bytes in browser so death animation playback starts immediately
if (typeof window !== 'undefined') {
  void fetchDeathAudioBytes();
}
