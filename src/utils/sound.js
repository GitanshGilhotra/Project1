// =================================================================
// 🎵 Web Audio Sound Effects & Birthday Music Box Synthesizer
// Clean, cute sound effects + built-in Happy Birthday melody!
// =================================================================

class CuteSoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.melodyTimer = null;
    this.isMelodyPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Cute Pop / Click Sound
  playPop(freq = 440) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.8, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  // Balloon Pop Sound (crisp burst)
  playBalloonPop() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);

      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {}
  }

  // Candle Blow Soft Whoosh + Sparkle
  playCandleBlow() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.35;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);

      setTimeout(() => this.playChime(), 180);
    } catch {}
  }

  // Envelope Unfold Warm Bell
  playEnvelopeOpen() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 0.35, 0.09, 'sine'), idx * 80);
    });
  }

  // Spin Wheel Tick
  playWheelTick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    this.playTone(950, 0.03, 0.06, 'triangle');
  }

  // Firework Sparkle Pop
  playFirework() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.25);

      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);

      [1046.5, 1318.5, 1567.98].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.16, 0.05, 'sine'), 60 + i * 35);
      });
    } catch {}
  }

  playTone(freq, duration = 0.25, volume = 0.1, type = 'sine') {
    if (this.muted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {}
  }

  // Heart Explosion / Chime Sound
  playChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 0.3, 0.12, 'triangle'), idx * 60);
    });
  }

  // Escaping NO Squeak
  playSqueak() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch {}
  }

  // Hug Warm Squeeze Low Bass Glow
  playHugSound() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(360, this.ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.5);
    } catch {}
  }

  // Built-in gentle Music Box "Happy Birthday" loop (works 100% offline!)
  startBirthdayMusicBox() {
    if (this.isMelodyPlaying) return;
    this.init();
    this.isMelodyPlaying = true;

    const melody = [
      [392.0, 320], [392.0, 220], [440.0, 500], [392.0, 500], [523.25, 500], [493.88, 900],
      [392.0, 320], [392.0, 220], [440.0, 500], [392.0, 500], [587.33, 500], [523.25, 900],
      [392.0, 320], [392.0, 220], [783.99, 500], [659.25, 500], [523.25, 500], [493.88, 500], [440.0, 850],
      [698.46, 320], [698.46, 220], [659.25, 500], [523.25, 500], [587.33, 500], [523.25, 1100]
    ];

    let step = 0;
    const playNext = () => {
      if (!this.isMelodyPlaying) return;
      const [freq, dur] = melody[step];
      if (!this.muted) {
        this.playTone(freq, Math.min(dur / 1000 + 0.15, 0.9), 0.075, 'sine');
        // Soft harmonic octave shimmer
        this.playTone(freq * 2, 0.25, 0.02, 'triangle');
      }
      step = (step + 1) % melody.length;
      this.melodyTimer = setTimeout(playNext, dur);
    };

    playNext();
  }

  stopBirthdayMusicBox() {
    this.isMelodyPlaying = false;
    if (this.melodyTimer) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }
}

export const soundFx = new CuteSoundManager();
