// Lightweight Web Audio API Arcade Sound Engine optimized for mobile & desktop CPUs

class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private winLoopTimer: number | null = null;
  private winLoopStep = 0;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.stopWinLoop();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.14);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.12,
    delay = 0,
    slideToFreq?: number,
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideToFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  private playKick(volume = 0.34) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  private playSnare(volume = 0.18) {
    const ctx = this.getContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1600, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(volume, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.12);

    this.playTone(185, 0.075, 'triangle', volume * 0.55, 0, 95);
  }

  private playHiHat(open = false, volume = 0.07) {
    const ctx = this.getContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, now);

    const dur = open ? 0.1 : 0.04;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + dur + 0.01);
  }

  public playBetNote(symbolIndex: number) {
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
    const freq = scale[symbolIndex % scale.length];
    this.playTone(freq, 0.08, 'triangle', 0.16);
  }

  public playClearOrClick() {
    this.playTone(340, 0.055, 'sine', 0.1, 0, 260);
  }

  public playSpinStart() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.08, 'square', 0.08, idx * 0.045);
    });
  }

  public playSpinTick(stepIndex: number, isSlowing: boolean) {
    const base = isSlowing ? 600 : 880;
    const pitch = base + (stepIndex % 6) * 48;
    this.playTone(pitch, isSlowing ? 0.065 : 0.035, 'square', isSlowing ? 0.1 : 0.065);
  }

  public playLuckyTrigger() {
    const arpeggio = [587.33, 739.99, 880, 1174.66, 880, 1174.66];
    arpeggio.forEach((f, i) => {
      this.playTone(f, 0.09, 'sawtooth', 0.08, i * 0.06);
    });
  }

  public playLuckyJumpTick(step: number) {
    const freqs = [784, 987.77, 1174.66, 1318.51, 1046.5];
    this.playTone(freqs[step % freqs.length], 0.07, 'square', 0.08);
  }

  public playLuckyFinalHit() {
    this.playKick(0.32);
    const fanfare = [783.99, 987.77, 1174.66, 1567.98];
    fanfare.forEach((f, i) => {
      this.playTone(f, 0.14, 'square', 0.1, i * 0.07);
    });
  }

  public playTingTong(step: number) {
    const isTing = step % 2 === 0;
    if (isTing) {
      this.playTone(1174.66, 0.09, 'triangle', 0.16);
    } else {
      this.playTone(880, 0.09, 'triangle', 0.16);
    }
  }

  public startWinLoop() {
    this.stopWinLoop();
    if (!this.enabled) return;

    const leadMelody: number[] = [
      1046.5, 0, 1318.51, 1567.98, 1318.51, 0, 1046.5, 1174.66,
      1174.66, 0, 987.77, 1174.66, 1567.98, 0, 1318.51, 1174.66,
      880.0, 0, 1046.5, 1318.51, 1760.0, 0, 1567.98, 1318.51,
      1396.91, 1318.51, 1174.66, 1046.5, 1174.66, 1318.51, 1567.98, 0,
    ];

    const bassLine: number[] = [
      130.81, 0, 261.63, 130.81, 196.0, 0, 261.63, 196.0,
      98.0, 0, 196.0, 98.0, 146.83, 0, 196.0, 146.83,
      110.0, 0, 220.0, 110.0, 164.81, 0, 220.0, 164.81,
      87.31, 0, 174.61, 87.31, 98.0, 0, 196.0, 246.94,
    ];

    const chordPads: Record<number, number[]> = {
      0: [523.25, 659.25],
      4: [523.25, 659.25],
      8: [392.0, 493.88],
      12: [392.0, 493.88],
      16: [440.0, 523.25],
      20: [440.0, 523.25],
      24: [349.23, 440.0],
      28: [392.0, 493.88],
    };

    this.winLoopStep = 0;

    const tick = () => {
      if (!this.enabled) {
        this.stopWinLoop();
        return;
      }

      const step = this.winLoopStep % 32;

      if (step % 2 === 0) {
        this.playKick(0.32);
      }
      if (step % 4 === 2) {
        this.playSnare(0.18);
      }
      if (step % 2 === 1) {
        this.playHiHat(step % 4 === 3, step % 4 === 3 ? 0.09 : 0.06);
      }

      const bass = bassLine[step];
      if (bass > 0) {
        this.playTone(bass, 0.13, 'triangle', 0.15);
      }

      const chord = chordPads[step];
      if (chord) {
        chord.forEach((f) => {
          this.playTone(f, 0.2, 'sine', 0.055);
        });
      }

      const lead = leadMelody[step];
      if (lead > 0) {
        this.playTone(lead, 0.14, 'square', 0.06);
      }

      this.winLoopStep += 1;
    };

    tick();
    this.winLoopTimer = window.setInterval(tick, 135);
  }

  public stopWinLoop() {
    if (this.winLoopTimer !== null) {
      clearInterval(this.winLoopTimer);
      this.winLoopTimer = null;
    }
  }

  public playMiss() {
    this.stopWinLoop();
    this.playTone(330, 0.14, 'sawtooth', 0.07, 0, 220);
    this.playTone(220, 0.24, 'sawtooth', 0.06, 0.14, 145);
  }

  public playCollect() {
    this.stopWinLoop();
    this.playTone(659.25, 0.07, 'triangle', 0.15, 0);
    this.playTone(987.77, 0.14, 'triangle', 0.16, 0.065);
  }

  public playRefund() {
    const notes = [440, 523.25, 659.25, 880];
    notes.forEach((f, i) => {
      this.playTone(f, 0.11, 'sine', 0.13, i * 0.07);
    });
  }
}

export const soundEngine = new SoundEngine();
