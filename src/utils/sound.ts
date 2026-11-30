// Subtle Web Audio API synthesized sound effects (zero external audio files)
import type { DangerCueType } from '../types';

export type EncounterAlertDangerType =
  | DangerCueType
  | 'murder'
  | 'stalker'
  | 'paranormal'
  | 'robber';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private disappointedAudio: HTMLAudioElement | null = null;

  constructor() {
    this.preloadDisappointedAudio();
  }

  private preloadDisappointedAudio() {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
    if (this.disappointedAudio) return;
    try {
      const audio = new Audio('/sfx/disappointed.mp4');
      audio.preload = 'auto';
      audio.volume = 0.7;
      this.disappointedAudio = audio;
    } catch {
      this.disappointedAudio = null;
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.disappointedAudio) {
      this.disappointedAudio.muted = muted;
      if (muted) {
        try {
          this.disappointedAudio.pause();
        } catch {
          // ignore
        }
      }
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
   * Visceral physical injury / damage "OUCH!" stinger (~0.38s).
   * Punchy body thud + rapid descending vocal-formant sweep + crisp transient crunch.
   */
  public playDamageOuchSfx() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(ctx.destination);

    // 1. Heavy low-end physical impact thud
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(165, now);
    thud.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    thudGain.gain.setValueAtTime(0.24, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    thud.connect(thudGain);
    thudGain.connect(master);
    thud.start(now);
    thud.stop(now + 0.17);

    // 2. Vocal-like descending "oof / ouch" formant sweep
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(680, now + 0.02);
    formant.frequency.exponentialRampToValueAtTime(210, now + 0.28);
    formant.Q.setValueAtTime(3.2, now + 0.02);
    formant.connect(master);

    const voice = ctx.createOscillator();
    const voiceGain = ctx.createGain();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(260, now + 0.015);
    voice.frequency.exponentialRampToValueAtTime(105, now + 0.29);
    voiceGain.gain.setValueAtTime(0.001, now + 0.015);
    voiceGain.gain.linearRampToValueAtTime(0.14, now + 0.035);
    voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 0.31);
    voice.connect(voiceGain);
    voiceGain.connect(formant);
    voice.start(now + 0.015);
    voice.stop(now + 0.33);

    // 3. Sharp crunch impact transient
    const noiseBuf = this.createNoiseBuffer(ctx, 0.085);
    if (noiseBuf) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1150, now);
      bp.Q.setValueAtTime(1.4, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.11, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(master);
      noise.start(now);
      noise.stop(now + 0.085);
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

  /**
   * Plays /sfx/disappointed.mp4 on scams, rejections, and missed opportunities,
   * respecting mute state and running safely as a no-op in Node/headless tests.
   */
  public playDisappointedSfx() {
    if (this.muted || typeof window === 'undefined') return;
    this.preloadDisappointedAudio();
    if (this.disappointedAudio) {
      try {
        this.disappointedAudio.muted = this.muted;
        this.disappointedAudio.currentTime = 0;
        const playPromise = this.disappointedAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            this.playDisappointedSynthFallback();
          });
        }
        return;
      } catch {
        // Fall back cleanly to Web Audio synth
      }
    }
    this.playDisappointedSynthFallback();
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
export const playDamageOuchSfx = () => soundEngine.playDamageOuchSfx();
export const playDisappointedSfx = () => soundEngine.playDisappointedSfx();
export const playEncounterAlertSfx = (dangerType?: EncounterAlertDangerType | null) =>
  soundEngine.playEncounterAlertSfx(dangerType);

