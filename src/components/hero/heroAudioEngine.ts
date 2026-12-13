import { HERO_ANIMATION_CONFIG } from '../../constants/animation';

const { audio: AUDIO_CFG } = HERO_ANIMATION_CONFIG;

/**
 * Lightweight procedural Web Audio API synthesizer producing a warm,
 * crystalline glass / liquid-chrome harmonic ambient bed that breathes
 * with the hero ribbon. Zero external audio assets required.
 */
export class HeroAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  private dataBuffer: Uint8Array<ArrayBuffer> | null = null;
  private oscillators: OscillatorNode[] = [];
  private isEnabled = false;
  private isSuppressed = false;
  private isDisposed = false;

  private ensureGraph(): boolean {
    if (this.isDisposed || typeof window === 'undefined') return false;
    if (this.ctx) return true;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(AUDIO_CFG.filterBaseHz, ctx.currentTime);
    filter.Q.setValueAtTime(1.6, ctx.currentTime);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.86;

    // Gentle stereo breathing LFO modulating the warm low-pass filter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(AUDIO_CFG.filterLfoRateHz, ctx.currentTime);
    lfoGain.gain.setValueAtTime(AUDIO_CFG.filterLfoDepthHz, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const voices: Array<{ type: OscillatorType; freq: number; gain: number; detune: number }> = [
      { type: 'sine', freq: AUDIO_CFG.fundamentalHz, gain: 0.42, detune: -3 },
      { type: 'sine', freq: AUDIO_CFG.fifthHz, gain: 0.24, detune: 4 },
      { type: 'triangle', freq: AUDIO_CFG.octaveHz, gain: 0.14, detune: -6 },
      { type: 'sine', freq: AUDIO_CFG.shimmerHz, gain: 0.08, detune: 7 },
    ];

    const oscList: OscillatorNode[] = [lfo];
    voices.forEach((voice) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = voice.type;
      osc.frequency.setValueAtTime(voice.freq, ctx.currentTime);
      osc.detune.setValueAtTime(voice.detune, ctx.currentTime);
      vGain.gain.setValueAtTime(voice.gain, ctx.currentTime);
      osc.connect(vGain);
      vGain.connect(filter);
      osc.start();
      oscList.push(osc);
    });

    filter.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filterNode = filter;
    this.analyser = analyser;
    this.dataBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    this.oscillators = oscList;
    return true;
  }

  private applyGain(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const active = this.isEnabled && !this.isSuppressed && !this.isDisposed;
    const target = active ? AUDIO_CFG.masterGain : 0.0001;
    const fadeSec = active ? AUDIO_CFG.fadeInSec : AUDIO_CFG.fadeOutSec;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(target, now + fadeSec);
  }

  public async setEnabled(enabled: boolean): Promise<boolean> {
    if (this.isDisposed) return false;
    this.isEnabled = enabled;

    if (enabled) {
      if (!this.ensureGraph()) {
        this.isEnabled = false;
        return false;
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        try {
          await this.ctx.resume();
        } catch {
          this.isEnabled = false;
          return false;
        }
      }
    }

    this.applyGain();
    return this.isEnabled;
  }

  public setSuppressed(suppressed: boolean): void {
    if (this.isSuppressed === suppressed) return;
    this.isSuppressed = suppressed;
    this.applyGain();
  }

  /** Zero-allocation normalized audio energy [0..1] for shader specular sync. */
  public getEnergy(): number {
    if (!this.isEnabled || this.isSuppressed || !this.analyser || !this.dataBuffer) {
      return 0;
    }
    this.analyser.getByteFrequencyData(this.dataBuffer);
    let sum = 0;
    const len = this.dataBuffer.length;
    for (let i = 0; i < len; i++) {
      sum += this.dataBuffer[i];
    }
    const avg = sum / (len * 255);
    return Math.min(1, avg * 3.8);
  }

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    this.isEnabled = false;

    this.oscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillator
      }
    });
    this.oscillators = [];

    try {
      this.filterNode?.disconnect();
      this.masterGain?.disconnect();
      this.analyser?.disconnect();
      void this.ctx?.close();
    } catch {
      // Ignore close errors during teardown
    }

    this.ctx = null;
    this.masterGain = null;
    this.filterNode = null;
    this.analyser = null;
    this.dataBuffer = null;
  }
}

export function readSoundPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(AUDIO_CFG.storageKey) === '1';
  } catch {
    return false;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(AUDIO_CFG.storageKey, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}
