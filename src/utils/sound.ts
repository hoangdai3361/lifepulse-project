// Subtle Web Audio API synthesized sound effects + local audio asset playback
import type { ActionIconName, DangerCueType, EventVisualTone, Gender } from '../types';
import { fetchWithRetry } from './network';

export type EncounterAlertDangerType =
  | DangerCueType
  | 'murder'
  | 'stalker'
  | 'paranormal'
  | 'robber';

export type AppearanceSfxKind = 'windChimes' | 'sadAppearance';

export const MAGIC_WIND_CHIMES_DURATION_SEC = 0.5;

export const DISAPPOINTED_SFX_URL = '/assets/aistudio/Spongebob_Sad_-_Sound_Effect_HD__6a6f6055.mp4';
const DISAPPOINTED_SFX_START_OFFSET_SEC = 0.12;
const DISAPPOINTED_SFX_GAIN = 1.35;

/**
 * Classifies appearance-related popups & events into distinct SFX cues:
 * - 'windChimes': Attractiveness compliments, love letters, admiration, or model scout discovery
 * - 'sadAppearance': Ugliness harassment, harsh appearance remarks, lookism bullying
 * - null: Non-appearance events or neutral envious whispers
 */
export function getAppearanceSfxKind(input: {
  icon?: ActionIconName | null;
  category?: string | null;
  eventTone?: EventVisualTone | null;
  popupTone?: string | null;
  id?: string | null;
}): AppearanceSfxKind | null {
  const icon = input.icon ?? null;
  if (icon === 'appearanceBullying' || icon === 'appearanceCyberbully') {
    return 'sadAppearance';
  }
  if (
    icon === 'appearanceAdmiration' ||
    icon === 'appearanceLoveLetter' ||
    icon === 'modelScout' ||
    input.id === 'model_scout_discovery'
  ) {
    return 'windChimes';
  }
  if (icon === 'appearanceWorkplaceRomance') {
    if (input.eventTone === 'good' || input.popupTone === 'positive') {
      return 'windChimes';
    }
    return null;
  }
  if (input.category === 'appearance') {
    if (input.eventTone === 'danger') return 'sadAppearance';
    if (input.eventTone === 'good') return 'windChimes';
  }
  return null;
}

export interface OuchVoiceProfile {
  f0Start: number;
  f0Peak: number;
  f0End: number;
  f1Start: number;
  f1End: number;
  f2Start: number;
  f2End: number;
  f3Start: number;
  f3End: number;
  chCenter: number;
  chAir: number;
}

export function getOuchVoiceProfile(gender: Gender = 'male'): OuchVoiceProfile {
  if (gender === 'female') {
    return {
      f0Start: 268,
      f0Peak: 348,
      f0End: 215,
      f1Start: 880,
      f1End: 520,
      f2Start: 1360,
      f2End: 990,
      f3Start: 2880,
      f3End: 2660,
      chCenter: 3650,
      chAir: 5400,
    };
  }
  if (gender === 'nonbinary') {
    return {
      f0Start: 202,
      f0Peak: 256,
      f0End: 162,
      f1Start: 810,
      f1End: 480,
      f2Start: 1240,
      f2End: 905,
      f3Start: 2660,
      f3End: 2450,
      chCenter: 3200,
      chAir: 5000,
    };
  }
  return {
    f0Start: 145,
    f0Peak: 184,
    f0End: 116,
    f1Start: 740,
    f1End: 440,
    f2Start: 1120,
    f2End: 820,
    f3Start: 2450,
    f3End: 2260,
    chCenter: 2750,
    chAir: 4600,
  };
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private disappointedAudio: HTMLAudioElement | null = null;
  private disappointedBlobUrl: string | null = null;
  private disappointedRawBytes: ArrayBuffer | null = null;
  private disappointedFetchPromise: Promise<ArrayBuffer | null> | null = null;
  private disappointedBuffer: AudioBuffer | null = null;
  private disappointedDecodePromise: Promise<AudioBuffer | null> | null = null;
  private activeDisappointedSource: AudioBufferSourceNode | null = null;
  private disappointedPlayToken = 0;
  private unlockListenersBound = false;

  constructor() {
    this.bindGestureUnlock();
    this.preloadDisappointedAudio();
  }

  private bindGestureUnlock() {
    if (typeof window === 'undefined' || this.unlockListenersBound) return;
    this.unlockListenersBound = true;
    const unlock = () => {
      if (this.muted) return;
      const ctx = this.getContext();
      if (ctx) {
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        void this.ensureDisappointedAudioBuffer(ctx);
      }
      if (ctx && ctx.state === 'running') {
        window.removeEventListener('pointerdown', unlock, true);
        window.removeEventListener('keydown', unlock, true);
      }
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('keydown', unlock, true);
  }

  private fetchDisappointedBytes(): Promise<ArrayBuffer | null> {
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      return Promise.resolve(null);
    }
    if (this.disappointedRawBytes) {
      return Promise.resolve(this.disappointedRawBytes);
    }
    if (!this.disappointedFetchPromise) {
      this.disappointedFetchPromise = fetchWithRetry(
        DISAPPOINTED_SFX_URL,
        { cache: 'force-cache' },
        { timeoutMs: 12_000, maxAttempts: 4, baseDelayMs: 250 }
      )
        .then(async (res) => {
          if (!res.ok) return null;
          const bytes = await res.arrayBuffer();
          if (bytes.byteLength === 0) return null;
          this.disappointedRawBytes = bytes;
          if (typeof URL !== 'undefined' && typeof Blob !== 'undefined' && !this.disappointedBlobUrl) {
            try {
              this.disappointedBlobUrl = URL.createObjectURL(
                new Blob([bytes], { type: 'video/mp4' })
              );
            } catch {
              // ignore blob creation failure
            }
          }
          return bytes;
        })
        .catch(() => {
          this.disappointedFetchPromise = null;
          return null;
        });
    }
    return this.disappointedFetchPromise;
  }

  private ensureDisappointedAudioBuffer(ctx: AudioContext): Promise<AudioBuffer | null> {
    if (this.disappointedBuffer) {
      return Promise.resolve(this.disappointedBuffer);
    }
    if (!this.disappointedDecodePromise) {
      this.disappointedDecodePromise = this.fetchDisappointedBytes()
        .then(async (bytes) => {
          if (!bytes) return null;
          try {
            // Slice creates an independent copy so decodeAudioData never detaches our cached buffer
            const decoded = await ctx.decodeAudioData(bytes.slice(0));
            this.disappointedBuffer = decoded;
            return decoded;
          } catch {
            return null;
          }
        })
        .finally(() => {
          if (!this.disappointedBuffer) {
            this.disappointedDecodePromise = null;
          }
        });
    }
    return this.disappointedDecodePromise;
  }

  private preloadDisappointedAudio() {
    if (typeof window === 'undefined') return;
    void this.fetchDisappointedBytes();
  }

  private stopActiveDisappointed() {
    if (this.activeDisappointedSource) {
      try {
        this.activeDisappointedSource.stop();
        this.activeDisappointedSource.disconnect();
      } catch {
        // ignore already stopped source
      }
      this.activeDisappointedSource = null;
    }
    if (this.disappointedAudio) {
      try {
        this.disappointedAudio.pause();
      } catch {
        // ignore
      }
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.disappointedPlayToken += 1;
      this.stopActiveDisappointed();
    }
    if (this.disappointedAudio) {
      this.disappointedAudio.muted = muted;
    }
    if (!muted && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer | null {
    try {
      const sampleRate = ctx.sampleRate || 44100;
      const frameCount = Math.max(1, Math.floor(sampleRate * durationSec));
      const buffer = ctx.createBuffer(1, frameCount, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frameCount; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    } catch {
      return null;
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playClick() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.05);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playAgeUp() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [440, 587.33];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(0.07, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.15);
    });
  }

  public playPositive() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.08, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.24);
    });
  }

  public playNegative() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.22);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playDeath() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [329.63, 293.66, 246.94, 196.0];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.075, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.38);
    });
  }

  public playFootstep() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.055);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playKeycard() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [659.25, 987.77].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.08, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.2);
    });
  }

  public playSiren() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.18].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now + offset);
      osc.frequency.exponentialRampToValueAtTime(240, now + offset + 0.16);
      gain.gain.setValueAtTime(0.065, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    });
  }

  public playEscapeVictory() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.085, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.26);
    });
  }

  public playGraze() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180 + Math.random() * 180, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.035);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  public playLaser() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680 + Math.random() * 90, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playShockwave() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.38);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  public playEnemyBoom() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.14);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playPlayerHit() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.16);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  /**
   * Serial Killers, Murderers & Stalkers — BitLife-inspired dramatic "DUN-DUN!" threat sting (~1.1s).
   * Hit 1: punchy low diminished triad (C2 + Eb2 + Gb2) with fast brass/piano low-pass sweep.
   * Hit 2 (+180ms): deeper G1 sub-bass drop + dark tension chord + crisp metallic suspense shimmer.
   */
  public playDangerKillerSfx() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Master tight limiter/bus for clean punch without clipping
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(ctx.destination);

    // Hit 1 (0ms): Abrupt punchy low diminished triad (C2, Eb2, Gb2)
    const hit1Filter = ctx.createBiquadFilter();
    hit1Filter.type = 'lowpass';
    hit1Filter.frequency.setValueAtTime(1180, now);
    hit1Filter.frequency.exponentialRampToValueAtTime(170, now + 0.21);
    hit1Filter.Q.setValueAtTime(4.2, now);
    hit1Filter.connect(master);

    const hit1Notes = [65.41, 77.78, 92.5]; // C2, Eb2, Gb2
    hit1Notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.13 : 0.095, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(hit1Filter);
      osc.start(now);
      osc.stop(now + 0.23);
    });

    // Hit 1 percussive transient thump
    const thump1 = ctx.createOscillator();
    const thump1Gain = ctx.createGain();
    thump1.type = 'sine';
    thump1.frequency.setValueAtTime(140, now);
    thump1.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    thump1Gain.gain.setValueAtTime(0.15, now);
    thump1Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    thump1.connect(thump1Gain);
    thump1Gain.connect(master);
    thump1.start(now);
    thump1.stop(now + 0.12);

    // Hit 2 (+180ms): Deeper sub-bass drop (G1) + dramatic dark chord + resonant low-pass sweep
    const t2 = now + 0.18;
    const hit2Filter = ctx.createBiquadFilter();
    hit2Filter.type = 'lowpass';
    hit2Filter.frequency.setValueAtTime(1320, t2);
    hit2Filter.frequency.exponentialRampToValueAtTime(140, t2 + 0.78);
    hit2Filter.Q.setValueAtTime(4.8, t2);
    hit2Filter.connect(master);

    // Deep G1 sub-bass drop
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(55.0, t2);
    sub.frequency.exponentialRampToValueAtTime(49.0, t2 + 0.12); // settles on G1 (49Hz)
    subGain.gain.setValueAtTime(0.001, t2);
    subGain.gain.linearRampToValueAtTime(0.22, t2 + 0.014);
    subGain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.92);
    sub.connect(subGain);
    subGain.connect(master);
    sub.start(t2);
    sub.stop(t2 + 0.95);

    // Dark dramatic chord over G1 (G1 + Bb1 + Db2 + G2)
    const hit2Chord = [49.0, 58.27, 69.3, 98.0];
    hit2Chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t2);
      gain.gain.setValueAtTime(0.001, t2);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.11 : 0.08, t2 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.86);
      osc.connect(gain);
      gain.connect(hit2Filter);
      osc.start(t2);
      osc.stop(t2 + 0.89);
    });

    // Crisp metallic suspense shimmer (tight dissonant high overtone)
    const shimmerFilter = ctx.createBiquadFilter();
    shimmerFilter.type = 'highpass';
    shimmerFilter.frequency.setValueAtTime(1250, t2);
    shimmerFilter.connect(master);

    [1567.98, 1661.22].forEach((freq) => {
      const shimmer = ctx.createOscillator();
      const sGain = ctx.createGain();
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(freq, t2);
      shimmer.frequency.exponentialRampToValueAtTime(freq * 0.975, t2 + 0.65);
      sGain.gain.setValueAtTime(0.001, t2);
      sGain.gain.linearRampToValueAtTime(0.026, t2 + 0.018);
      sGain.gain.exponentialRampToValueAtTime(0.0008, t2 + 0.7);
      shimmer.connect(sGain);
      sGain.connect(shimmerFilter);
      shimmer.start(t2);
      shimmer.stop(t2 + 0.72);
    });
  }

  /**
   * Ghosts & Paranormal Hauntings — BitLife-inspired eerie haunted chime (~1.1s).
   * Descending theremin/bell tritone glide (E5 -> Bb4) with sinusoidal vibrato,
   * layered over a hollow minor-sixth chime and soft ghostly breath noise.
   */
  public playDangerGhostSfx() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(ctx.destination);

    // 1. Eerie descending theremin glide (E5 659.25Hz -> Bb4 466.16Hz tritone) with sinusoidal vibrato
    const theremin = ctx.createOscillator();
    const thereminGain = ctx.createGain();
    theremin.type = 'sine';
    theremin.frequency.setValueAtTime(659.25, now);
    theremin.frequency.exponentialRampToValueAtTime(466.16, now + 0.88);

    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(6.2, now);
    lfoDepth.gain.setValueAtTime(14, now);
    lfo.connect(lfoDepth);
    lfoDepth.connect(theremin.frequency);

    thereminGain.gain.setValueAtTime(0.001, now);
    thereminGain.gain.linearRampToValueAtTime(0.11, now + 0.055);
    thereminGain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

    theremin.connect(thereminGain);
    thereminGain.connect(master);
    lfo.start(now);
    theremin.start(now);
    lfo.stop(now + 1.08);
    theremin.stop(now + 1.08);

    // 2. Hollow minor-sixth haunted bell chime (C5 523.25Hz + Ab5 830.61Hz + hollow E4 329.63Hz)
    const chimeNotes = [
      { freq: 523.25, delay: 0.0, peak: 0.085, dur: 0.92, type: 'triangle' as OscillatorType },
      { freq: 830.61, delay: 0.035, peak: 0.06, dur: 0.85, type: 'sine' as OscillatorType },
      { freq: 329.63, delay: 0.015, peak: 0.055, dur: 0.96, type: 'sine' as OscillatorType },
    ];
    chimeNotes.forEach(({ freq, delay, peak, dur, type }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(peak, now + delay + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    });

    // 3. Soft ghostly breath noise (bandpass-swept whisper)
    const noiseBuf = this.createNoiseBuffer(ctx, 0.85);
    if (noiseBuf) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(980, now);
      bp.frequency.exponentialRampToValueAtTime(520, now + 0.82);
      bp.Q.setValueAtTime(5.5, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.042, now + 0.14);
      nGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.82);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(master);
      noise.start(now);
      noise.stop(now + 0.85);
    }
  }

  /**
   * Robbers, Muggers, Home Invasions & Armed Ambushes — BitLife-inspired urgent alert (~0.72s).
   * Sharp percussive thud + tense double-pulse minor-second warning stab (D2 + Eb2 staccato bursts).
   */
  public playDangerCrimeSfx() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(ctx.destination);

    // 1. Sharp percussive impact thud
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(170, now);
    thud.frequency.exponentialRampToValueAtTime(44, now + 0.11);
    thudGain.gain.setValueAtTime(0.18, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    thud.connect(thudGain);
    thudGain.connect(master);
    thud.start(now);
    thud.stop(now + 0.14);

    // Crisp transient snap for urgent attack
    const snapBuf = this.createNoiseBuffer(ctx, 0.055);
    if (snapBuf) {
      const snap = ctx.createBufferSource();
      snap.buffer = snapBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1400, now);
      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.055, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
      snap.connect(hp);
      hp.connect(snapGain);
      snapGain.connect(master);
      snap.start(now);
      snap.stop(now + 0.052);
    }

    // 2. Tense double-pulse minor-second warning stab (D2 73.42Hz + Eb2 77.78Hz + upper alert octave)
    const pulses = [
      { offset: 0.03, dur: 0.15, peak: 0.115 },
      { offset: 0.22, dur: 0.42, peak: 0.13 },
    ];

    pulses.forEach(({ offset, dur, peak }) => {
      const start = now + offset;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1450, start);
      filter.frequency.exponentialRampToValueAtTime(300, start + dur);
      filter.Q.setValueAtTime(3.6, start);
      filter.connect(master);

      const stabFreqs = [73.42, 77.78, 146.83, 155.56]; // D2 + Eb2 & D3 + Eb3
      stabFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx < 2 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(idx < 2 ? peak : peak * 0.55, start + 0.009);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(filter);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    });
  }

  /**
   * Gendered vocal "OUCH!" (/aʊtʃ/) injury stinger (~0.38s):
   * Brief physical impact thud + 3-formant /aʊ/ diphthong ("OW") + crisp palatal /tʃ/ ("CH!") burst,
   * pitched and formant-shifted distinctly for male, female, and non-binary voices.
   */
  public playDamageOuchSfx(gender: Gender = 'male') {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const voiceProfile = getOuchVoiceProfile(gender);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(ctx.destination);

    // 1. Short impact thud at t=0 so physical contact feels snappy without masking the voice
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145, now);
    thud.frequency.exponentialRampToValueAtTime(45, now + 0.075);
    thudGain.gain.setValueAtTime(0.15, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    thud.connect(thudGain);
    thudGain.connect(master);
    thud.start(now);
    thud.stop(now + 0.085);

    // 2. Glottal vocal excitation ("OU-" vowel source: sawtooth harmonics + fundamental triangle + subtle breath)
    const vStart = now + 0.012;
    const vPeak = now + 0.052;
    const vEnd = now + 0.195;

    const glottalBus = ctx.createGain();
    glottalBus.gain.setValueAtTime(1.0, vStart);

    const sourceLowpass = ctx.createBiquadFilter();
    sourceLowpass.type = 'lowpass';
    sourceLowpass.frequency.setValueAtTime(gender === 'female' ? 4400 : 3600, vStart);
    glottalBus.connect(sourceLowpass);

    const glottalSaw = ctx.createOscillator();
    const sawGain = ctx.createGain();
    glottalSaw.type = 'sawtooth';
    glottalSaw.frequency.setValueAtTime(voiceProfile.f0Start, vStart);
    glottalSaw.frequency.exponentialRampToValueAtTime(voiceProfile.f0Peak, vPeak);
    glottalSaw.frequency.exponentialRampToValueAtTime(voiceProfile.f0End, vEnd);
    sawGain.gain.setValueAtTime(0.32, vStart);
    glottalSaw.connect(sawGain);
    sawGain.connect(glottalBus);
    glottalSaw.start(vStart);
    glottalSaw.stop(vEnd + 0.02);

    const glottalTri = ctx.createOscillator();
    const triGain = ctx.createGain();
    glottalTri.type = 'triangle';
    glottalTri.frequency.setValueAtTime(voiceProfile.f0Start, vStart);
    glottalTri.frequency.exponentialRampToValueAtTime(voiceProfile.f0Peak, vPeak);
    glottalTri.frequency.exponentialRampToValueAtTime(voiceProfile.f0End, vEnd);
    triGain.gain.setValueAtTime(0.16, vStart);
    glottalTri.connect(triGain);
    triGain.connect(glottalBus);
    glottalTri.start(vStart);
    glottalTri.stop(vEnd + 0.02);

    const breathBuf = this.createNoiseBuffer(ctx, 0.2);
    if (breathBuf) {
      const breath = ctx.createBufferSource();
      breath.buffer = breathBuf;
      const breathGain = ctx.createGain();
      breathGain.gain.setValueAtTime(0.05, vStart);
      breath.connect(breathGain);
      breathGain.connect(glottalBus);
      breath.start(vStart);
      breath.stop(vEnd + 0.01);
    }

    // 3. Parallel 3-formant vocal tract filters shaping /ɑ/ -> /ʊ/ ("OU")
    const vowelEnv = ctx.createGain();
    vowelEnv.gain.setValueAtTime(0.001, vStart);
    vowelEnv.gain.linearRampToValueAtTime(0.62, vStart + 0.022);
    vowelEnv.gain.setValueAtTime(0.54, now + 0.145);
    vowelEnv.gain.exponentialRampToValueAtTime(0.001, vEnd);
    vowelEnv.connect(master);

    const formants: Array<{
      startFreq: number;
      endFreq: number;
      q: number;
      gain: number;
    }> = [
      { startFreq: voiceProfile.f1Start, endFreq: voiceProfile.f1End, q: 6.5, gain: 1.0 },
      { startFreq: voiceProfile.f2Start, endFreq: voiceProfile.f2End, q: 8.0, gain: 0.65 },
      { startFreq: voiceProfile.f3Start, endFreq: voiceProfile.f3End, q: 9.5, gain: 0.28 },
    ];

    formants.forEach(({ startFreq, endFreq, q, gain }) => {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(startFreq, vStart);
      bp.frequency.exponentialRampToValueAtTime(endFreq, vEnd - 0.012);
      bp.Q.setValueAtTime(q, vStart);

      const fGain = ctx.createGain();
      fGain.gain.setValueAtTime(gain, vStart);

      sourceLowpass.connect(bp);
      bp.connect(fGain);
      fGain.connect(vowelEnv);
    });

    // 4. Crisp /tʃ/ ("CH!") palatal affricate burst immediately after brief glottal stop
    const chStart = now + 0.198;
    const chEnd = now + 0.365;
    const chBuf = this.createNoiseBuffer(ctx, 0.18);
    if (chBuf) {
      const chNoise = ctx.createBufferSource();
      chNoise.buffer = chBuf;

      const chHp = ctx.createBiquadFilter();
      chHp.type = 'highpass';
      chHp.frequency.setValueAtTime(1750, chStart);

      const chBpMain = ctx.createBiquadFilter();
      chBpMain.type = 'bandpass';
      chBpMain.frequency.setValueAtTime(voiceProfile.chCenter, chStart);
      chBpMain.Q.setValueAtTime(2.0, chStart);

      const chBpAir = ctx.createBiquadFilter();
      chBpAir.type = 'bandpass';
      chBpAir.frequency.setValueAtTime(voiceProfile.chAir, chStart);
      chBpAir.Q.setValueAtTime(2.2, chStart);

      const chMainGain = ctx.createGain();
      chMainGain.gain.setValueAtTime(0.36, chStart);

      const chAirGain = ctx.createGain();
      chAirGain.gain.setValueAtTime(0.15, chStart);

      const chEnv = ctx.createGain();
      chEnv.gain.setValueAtTime(0.001, chStart - 0.003);
      chEnv.gain.linearRampToValueAtTime(1.0, chStart + 0.012);
      chEnv.gain.exponentialRampToValueAtTime(0.001, chEnd);

      chNoise.connect(chHp);
      chHp.connect(chBpMain);
      chHp.connect(chBpAir);
      chBpMain.connect(chMainGain);
      chBpAir.connect(chAirGain);
      chMainGain.connect(chEnv);
      chAirGain.connect(chEnv);
      chEnv.connect(master);

      chNoise.start(chStart - 0.003);
      chNoise.stop(chEnd + 0.01);
    }
  }

  /**
   * Synthesized comedic descending brass "wah-wah-waaah" fallback when MP4 playback is unavailable.
   */
  private playDisappointedSynthFallback() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [
      { freq: 311.13, start: 0.0, dur: 0.28 },
      { freq: 293.66, start: 0.3, dur: 0.28 },
      { freq: 277.18, start: 0.6, dur: 0.28 },
      { freq: 261.63, start: 0.9, dur: 0.58 },
    ];
    notes.forEach(({ freq, start, dur }, idx) => {
      const t0 = now + start;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 3 ? 850 : 1100, t0);
      filter.frequency.exponentialRampToValueAtTime(340, t0 + dur);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      if (idx === 3) {
        osc.frequency.exponentialRampToValueAtTime(freq * 0.9, t0 + dur);
      }
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.085, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    });
  }

  private playDecodedDisappointedBuffer(ctx: AudioContext, buffer: AudioBuffer, token: number) {
    if (this.muted || token !== this.disappointedPlayToken) return;
    this.stopActiveDisappointed();
    const startSource = () => {
      if (this.muted || token !== this.disappointedPlayToken) return;
      try {
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        gain.gain.setValueAtTime(DISAPPOINTED_SFX_GAIN, ctx.currentTime);
        source.connect(gain);
        gain.connect(ctx.destination);
        source.onended = () => {
          if (this.activeDisappointedSource === source) {
            this.activeDisappointedSource = null;
          }
          try {
            source.disconnect();
            gain.disconnect();
          } catch {
            // ignore
          }
        };
        this.activeDisappointedSource = source;
        const offset = Math.min(DISAPPOINTED_SFX_START_OFFSET_SEC, Math.max(0, buffer.duration - 0.1));
        source.start(0, offset);
      } catch {
        this.playDisappointedHtmlAudioFallback(token);
      }
    };

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(startSource)
        .catch(() => this.playDisappointedHtmlAudioFallback(token));
    } else {
      startSource();
    }
  }

  private playDisappointedHtmlAudioFallback(token: number) {
    if (this.muted || token !== this.disappointedPlayToken || typeof Audio === 'undefined') {
      return;
    }
    try {
      const src = this.disappointedBlobUrl ?? DISAPPOINTED_SFX_URL;
      const audio = new Audio(src);
      audio.volume = 1.0;
      audio.muted = false;
      this.disappointedAudio = audio;
      const attemptPlay = () => {
        if (this.muted || token !== this.disappointedPlayToken) return;
        try {
          if (audio.duration && Number.isFinite(audio.duration) && audio.duration > DISAPPOINTED_SFX_START_OFFSET_SEC) {
            audio.currentTime = DISAPPOINTED_SFX_START_OFFSET_SEC;
          }
        } catch {
          // ignore seek error before metadata
        }
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (!this.muted && token === this.disappointedPlayToken) {
              this.playDisappointedSynthFallback();
            }
          });
        }
      };
      attemptPlay();
    } catch {
      this.playDisappointedSynthFallback();
    }
  }

  /**
   * Plays the SpongeBob Sad disappointed SFX MP4 on scams, rejections, and declined/missed good chances.
   * Primary path decodes the MP4 audio track into a Web Audio AudioBuffer (via fetchWithRetry with
   * same-origin credentials) so playback is instant, boosted cleanly, and immune to iframe media quirks.
   */
  public playDisappointedSfx() {
    if (this.muted || typeof window === 'undefined') return;
    const token = ++this.disappointedPlayToken;
    this.stopActiveDisappointed();

    const ctx = this.getContext();
    if (ctx) {
      if (this.disappointedBuffer) {
        this.playDecodedDisappointedBuffer(ctx, this.disappointedBuffer, token);
        return;
      }
      void this.ensureDisappointedAudioBuffer(ctx).then((buffer) => {
        if (this.muted || token !== this.disappointedPlayToken) return;
        if (buffer) {
          this.playDecodedDisappointedBuffer(ctx, buffer, token);
        } else {
          this.playDisappointedHtmlAudioFallback(token);
        }
      });
      return;
    }

    this.playDisappointedHtmlAudioFallback(token);
  }

  /**
   * Shimmering Magic Wind Chimes sound effect (strictly 0.50 seconds total duration)
   * for attractiveness compliments, admiration pop-ups, and romantic/modeling discovery.
   */
  public playMagicWindChimesSfx() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const totalDur = MAGIC_WIND_CHIMES_DURATION_SEC; // 0.50s exact cap

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.75, now + 0.02);
    master.gain.setValueAtTime(0.72, now + totalDur - 0.14);
    master.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);
    master.connect(ctx.destination);

    // Ascending crystal wind-chime bell cluster finishing cleanly at now + 0.50s
    const chimes = [
      { freq: 1046.5, start: 0.0, dur: 0.24, vol: 0.055 },   // C6
      { freq: 1318.51, start: 0.05, dur: 0.24, vol: 0.06 },  // E6
      { freq: 1567.98, start: 0.1, dur: 0.24, vol: 0.065 },  // G6
      { freq: 1975.53, start: 0.15, dur: 0.24, vol: 0.06 },  // B6
      { freq: 2349.32, start: 0.2, dur: 0.24, vol: 0.055 },  // D7
      { freq: 2637.02, start: 0.25, dur: 0.25, vol: 0.05 },  // E7 (ends at 0.50s)
    ];

    chimes.forEach(({ freq, start, dur, vol }) => {
      const t0 = now + start;
      const tEnd = Math.min(now + totalDur, t0 + dur);

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      // Subtle metallic bell shimmer overtone
      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(freq * 2.0, t0);

      harmGain.gain.setValueAtTime(0.28, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

      osc.connect(gain);
      harmonic.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(master);

      osc.start(t0);
      harmonic.start(t0);
      osc.stop(tEnd);
      harmonic.stop(tEnd);
    });
  }

  /**
   * Melancholy, sorrowful descending minor-key SFX for ugliness harassment & hurtful looks remarks.
   * Distinct from comedic disappointed brass and standard negative buzz.
   */
  public playSadAppearanceSfx() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.85, now + 0.03);
    master.gain.setValueAtTime(0.8, now + 0.62);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.88);
    master.connect(ctx.destination);

    // Gentle wistful minor phrase (E4 -> D4 -> C4 -> A3) with warm lowpass tone
    const notes = [
      { freq: 329.63, start: 0.0, dur: 0.22, vol: 0.07, droop: false },  // E4
      { freq: 293.66, start: 0.19, dur: 0.22, vol: 0.068, droop: false }, // D4
      { freq: 261.63, start: 0.38, dur: 0.24, vol: 0.065, droop: false }, // C4
      { freq: 220.0, start: 0.56, dur: 0.32, vol: 0.075, droop: true },   // A3 sigh
    ];

    notes.forEach(({ freq, start, dur, vol, droop }) => {
      const t0 = now + start;
      const tEnd = t0 + dur;

      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const subGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      if (droop) {
        osc.frequency.exponentialRampToValueAtTime(freq * 0.965, tEnd);
      }

      sub.type = 'sine';
      sub.frequency.setValueAtTime(freq * 0.5, t0);
      subGain.gain.setValueAtTime(0.32, t0);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, t0);
      filter.frequency.exponentialRampToValueAtTime(360, tEnd);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

      osc.connect(filter);
      sub.connect(subGain);
      subGain.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(t0);
      sub.start(t0);
      osc.stop(tEnd + 0.01);
      sub.stop(tEnd + 0.01);
    });
  }

  public playAppearanceSfx(kind?: AppearanceSfxKind | null) {
    if (kind === 'windChimes') {
      this.playMagicWindChimesSfx();
    } else if (kind === 'sadAppearance') {
      this.playSadAppearanceSfx();
    }
  }

  /**
   * Unified danger alert router:
   * - 'killer' | 'murder' | 'stalker' -> playDangerKillerSfx()
   * - 'ghost' | 'paranormal' -> playDangerGhostSfx()
   * - 'robber' | 'crime' | 'lethal' -> playDangerCrimeSfx()
   */
  public playEncounterAlertSfx(dangerType?: EncounterAlertDangerType | null) {
    if (!dangerType) return;
    switch (dangerType) {
      case 'killer':
      case 'murder':
      case 'stalker':
        this.playDangerKillerSfx();
        break;
      case 'ghost':
      case 'paranormal':
        this.playDangerGhostSfx();
        break;
      case 'robber':
      case 'crime':
      case 'lethal':
        this.playDangerCrimeSfx();
        break;
      default:
        break;
    }
  }
}

export const soundEngine = new SoundEngine();

export const playGraze = () => soundEngine.playGraze();
export const playLaser = () => soundEngine.playLaser();
export const playShockwave = () => soundEngine.playShockwave();
export const playEnemyBoom = () => soundEngine.playEnemyBoom();
export const playPlayerHit = () => soundEngine.playPlayerHit();
export const playDangerKillerSfx = () => soundEngine.playDangerKillerSfx();
export const playDangerGhostSfx = () => soundEngine.playDangerGhostSfx();
export const playDangerCrimeSfx = () => soundEngine.playDangerCrimeSfx();
export const playDamageOuchSfx = (gender?: Gender) => soundEngine.playDamageOuchSfx(gender);
export const playDisappointedSfx = () => soundEngine.playDisappointedSfx();
export const playMagicWindChimesSfx = () => soundEngine.playMagicWindChimesSfx();
export const playSadAppearanceSfx = () => soundEngine.playSadAppearanceSfx();
export const playAppearanceSfx = (kind?: AppearanceSfxKind | null) =>
  soundEngine.playAppearanceSfx(kind);
export const playEncounterAlertSfx = (dangerType?: EncounterAlertDangerType | null) =>
  soundEngine.playEncounterAlertSfx(dangerType);

