// Diseño sonoro delicado y orgánico para las interacciones táctiles (Web Audio API puro, 0 KB de red)
// Sonidos suaves tipo caja de música, roce de papel artesanal, acorde tibio de vinilo y destello al raspar.

class GentleSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noiseBuffer = null;
    this.lastScratchMs = 0;
  }

  unlock() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      if (!this.noiseBuffer && this.ctx) {
        const len = Math.floor(this.ctx.sampleRate * 0.35);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          // Ruido rosa suave (sin agudos ásperos)
          b0 = 0.99765 * b0 + white * 0.099046;
          b1 = 0.96300 * b1 + white * 0.2965164;
          b2 = 0.57000 * b2 + white * 1.0526913;
          data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
        }
        this.noiseBuffer = buf;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.enabled) this.unlock();
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) this.playSoftTap(660);
    return this.enabled;
  }

  // Micro-toque cálido tipo gota / marimba suave para botones y navegación
  playSoftTap(freq = 540) {
    const ctx = this.unlock();
    if (!ctx || !this.enabled) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.065);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Roce suave de papel artesanal (para voltear Polaroids y desplegar la Cartulina 3D)
  playPaperFlip(opening = true) {
    const ctx = this.unlock();
    if (!ctx || !this.enabled || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(opening ? 780 : 1120, now);
    filter.frequency.exponentialRampToValueAtTime(opening ? 1280 : 720, now + 0.16);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.2);

    // Sutil armónico de madera suave debajo del papel
    this.playSoftTap(opening ? 480 : 410);
  }

  // Acorde tibio tipo caja de música / vinilo al abrir una canción de Spotify
  playVinylOpen(open = true) {
    const ctx = this.unlock();
    if (!ctx || !this.enabled) return;

    if (!open) {
      this.playSoftTap(420);
      return;
    }

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77]; // Cmaj7 suave (Do5, Mi5, Sol5, Si5)
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1650, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.022, t0 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.52);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.56);
    });
  }

  // Campanita cálida + papel al romper el sello dorado de un sobre
  playEnvelopeOpen() {
    const ctx = this.unlock();
    if (!ctx || !this.enabled) return;

    this.playPaperFlip(true);
    const now = ctx.currentTime;
    const chimes = [659.25, 880, 1046.5]; // Mi5 -> La5 -> Do6 delicado

    chimes.forEach((freq, idx) => {
      const t0 = now + 0.05 + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.028, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.65);
    });
  }

  // Grano sutil al raspar la tarjeta dorada con el dedo
  playScratchBrush() {
    const nowMs = performance.now();
    if (nowMs - this.lastScratchMs < 75) return;
    this.lastScratchMs = nowMs;

    const ctx = this.unlock();
    if (!ctx || !this.enabled || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1450 + Math.random() * 350, now);
    filter.Q.value = 2.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.026, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.075);
  }

  // Arpegio cristalino cuando se descubre completa la sorpresa del 25 de diciembre
  playSparkleReveal() {
    const ctx = this.unlock();
    if (!ctx || !this.enabled) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.032, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.76);
    });
  }

  // Acorde mágico de arpa y celesta inspirado en Evangeline / Studio Ghibli para el beso final
  playEvangelineWish() {
    const ctx = this.unlock();
    if (!ctx || !this.enabled) return;

    const now = ctx.currentTime;
    // Fmaj9 -> Cmaj9 luminoso y cinematográfico
    const arp = [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    arp.forEach((freq, idx) => {
      const t0 = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, t0);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2400, t0);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.03, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);

      osc.connect(filter);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t0);
      harmonic.start(t0);
      osc.stop(t0 + 1.4);
      harmonic.stop(t0 + 1.4);
    });
  }
}

export const sfx = new GentleSoundEngine();
