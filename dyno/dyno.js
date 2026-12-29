'use strict';

(() => {
  const LOSS_BY_DRIVE = {
    FWD: 0.12,
    RWD: 0.15,
    AWD: 0.20
  };

  const LBFT_TO_NM = 1.35582;
  const RPM_CROSSING = 5252;

  // Catálogo calibrado de 12 clásicos + perfil de sonido Web Audio + detalles visuales
  const CARS = [
    {
      id: 'supra-mk4',
      name: 'Toyota Supra MK4 (2JZ-GTE)',
      shortName: 'Supra MK4 (2JZ)',
      stockHp: 320,
      peakHpRpm: 5600,
      stockTq: 315,
      peakTqRpm: 4000,
      redline: 7000,
      drivetrain: 'RWD',
      weightKg: 1570,
      induction: 'turbo',
      shape: 'coupe',
      engineSound: 'i6',
      engineLabel: 'I6 TURBO',
      hasWing: true,
      hasScoop: false,
      bodyTone: '#262932',
      accentTone: '#e05d2e',
      note: 'Biturbo legendario: aguanta mucho boost antes de pedir internos.'
    },
    {
      id: 'civic-k20',
      name: 'Honda Civic Type R / Si (K20)',
      shortName: 'Civic K20',
      stockHp: 200,
      peakHpRpm: 7800,
      stockTq: 145,
      peakTqRpm: 6000,
      redline: 8300,
      drivetrain: 'FWD',
      weightKg: 1260,
      induction: 'na',
      shape: 'hatch',
      engineSound: 'i4',
      engineLabel: 'I4 VTEC',
      hasWing: true,
      hasScoop: false,
      bodyTone: '#2a2d36',
      accentTone: '#e84838',
      note: 'Atmosférico de giro alto: poca pérdida FWD y grito limpio en VTEC.'
    },
    {
      id: 'gtr-r34',
      name: 'Nissan Skyline GT-R R34 (RB26)',
      shortName: 'Skyline GT-R R34',
      stockHp: 280,
      peakHpRpm: 6800,
      stockTq: 289,
      peakTqRpm: 4400,
      redline: 8000,
      drivetrain: 'AWD',
      weightKg: 1560,
      induction: 'turbo',
      shape: 'coupe',
      engineSound: 'i6',
      engineLabel: 'I6 TWIN-T',
      hasWing: true,
      hasScoop: false,
      bodyTone: '#202b3d',
      accentTone: '#4f90e8',
      note: '280 HP de catálogo por el pacto japonés (AWD pierde ~20% en rodillos).'
    },
    {
      id: 'rx7-fd',
      name: 'Mazda RX-7 FD (13B-REW)',
      shortName: 'RX-7 FD (13B)',
      stockHp: 276,
      peakHpRpm: 6500,
      stockTq: 231,
      peakTqRpm: 5000,
      redline: 8500,
      drivetrain: 'RWD',
      weightKg: 1280,
      induction: 'turbo',
      shape: 'coupe',
      engineSound: 'rotary',
      engineLabel: 'ROTATIVO 13B',
      hasWing: true,
      hasScoop: false,
      bodyTone: '#362223',
      accentTone: '#f0a13a',
      note: 'Rotativo liviano y adicto a girar hasta 8,500 RPM con sonido inconfundible.'
    },
    {
      id: 'evo-ix',
      name: 'Mitsubishi Lancer Evo IX',
      shortName: 'Evo IX (4G63T)',
      stockHp: 286,
      peakHpRpm: 6500,
      stockTq: 289,
      peakTqRpm: 3500,
      redline: 7500,
      drivetrain: 'AWD',
      weightKg: 1480,
      induction: 'turbo',
      shape: 'sedan',
      engineSound: 'i4',
      engineLabel: 'I4 TURBO',
      hasWing: true,
      hasScoop: true,
      bodyTone: '#2d2b2e',
      accentTone: '#e05d2e',
      note: 'Tracción total brutal para salir catapultado en el 0–100.'
    },
    {
      id: 'wrx-sti',
      name: 'Subaru WRX STI (EJ257)',
      shortName: 'WRX STI',
      stockHp: 305,
      peakHpRpm: 6000,
      stockTq: 290,
      peakTqRpm: 4000,
      redline: 6800,
      drivetrain: 'AWD',
      weightKg: 1530,
      induction: 'turbo',
      shape: 'sedan',
      engineSound: 'boxer',
      engineLabel: 'BOXER 4T',
      hasWing: true,
      hasScoop: true,
      bodyTone: '#1f2839',
      accentTone: '#f0b83a',
      note: 'Boxer turbo con gorgoteo desigual y ~20% de pérdida simétrica AWD.'
    },
    {
      id: 'mustang-gt',
      name: 'Ford Mustang GT (Coyote 5.0)',
      shortName: 'Mustang GT 5.0',
      stockHp: 460,
      peakHpRpm: 7000,
      stockTq: 420,
      peakTqRpm: 4600,
      redline: 7500,
      drivetrain: 'RWD',
      weightKg: 1685,
      induction: 'na',
      shape: 'muscle',
      engineSound: 'v8',
      engineLabel: 'V8 5.0 NA',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#232830',
      accentTone: '#f0a13a',
      note: 'V8 atmosférico que ama el escape libre, E85 y un buen supercargador.'
    },
    {
      id: 'm3-e46',
      name: 'BMW M3 E46 (S54)',
      shortName: 'BMW M3 E46',
      stockHp: 333,
      peakHpRpm: 7900,
      stockTq: 262,
      peakTqRpm: 4900,
      redline: 8000,
      drivetrain: 'RWD',
      weightKg: 1549,
      induction: 'na',
      shape: 'coupe',
      engineSound: 'i6',
      engineLabel: 'I6 S54 NA',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#262b33',
      accentTone: '#5a9be8',
      note: 'Seis en línea con mariposas individuales que grita metálico hasta 8,000 RPM.'
    },
    {
      id: 'ae86',
      name: 'Toyota Corolla AE86 (4A-GE)',
      shortName: 'Corolla AE86',
      stockHp: 130,
      peakHpRpm: 6600,
      stockTq: 110,
      peakTqRpm: 5200,
      redline: 7600,
      drivetrain: 'RWD',
      weightKg: 970,
      induction: 'na',
      shape: 'hatch',
      engineSound: 'i4',
      engineLabel: 'I4 4A-GE',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#303136',
      accentTone: '#e8e2d5',
      note: 'Peso pluma de 970 kg: aquí importa más la sonrisa por kilo que el número bruto.'
    },
    {
      id: 'golf-gti',
      name: 'VW Golf GTI (EA888)',
      shortName: 'Golf GTI',
      stockHp: 228,
      peakHpRpm: 5500,
      stockTq: 258,
      peakTqRpm: 3600,
      redline: 6800,
      drivetrain: 'FWD',
      weightKg: 1385,
      induction: 'turbo',
      shape: 'hatch',
      engineSound: 'i4',
      engineLabel: 'I4 TURBO',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#2b282b',
      accentTone: '#e04f38',
      note: 'Con Stage 1 despierta como otro carro gracias al par turbo en medio régimen.'
    },
    {
      id: '350z',
      name: 'Nissan 350Z (VQ35DE)',
      shortName: 'Nissan 350Z',
      stockHp: 287,
      peakHpRpm: 6200,
      stockTq: 274,
      peakTqRpm: 4800,
      redline: 6800,
      drivetrain: 'RWD',
      weightKg: 1446,
      induction: 'na',
      shape: 'coupe',
      engineSound: 'v6',
      engineLabel: 'V6 VQ35',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#2f2925',
      accentTone: '#f09e38',
      note: 'V6 trompeta con buena base RWD; se vuelve serio cuando entra aire a presión.'
    },
    {
      id: 'camaro-ss',
      name: 'Chevrolet Camaro SS (LS3 6.2)',
      shortName: 'Camaro SS (LS3)',
      stockHp: 426,
      peakHpRpm: 5900,
      stockTq: 420,
      peakTqRpm: 4600,
      redline: 6700,
      drivetrain: 'RWD',
      weightKg: 1750,
      induction: 'na',
      shape: 'muscle',
      engineSound: 'v8',
      engineLabel: 'V8 6.2 LS3',
      hasWing: false,
      hasScoop: false,
      bodyTone: '#2b2a25',
      accentTone: '#f0b83a',
      note: 'Torque americano desde abajo; el cruce en 5,252 RPM se siente como patada.'
    }
  ];

  // Fallback sincronizado con ranking.json
  const FALLBACK_RANKING = [
    {
      piloto: 'Taller Colita',
      auto: 'Toyota Supra MK4 (2JZ-GTE)',
      mods: 'Admisión + Escape + Repro Stg 2 + Turbo+IC + E85',
      traccion: 'RWD',
      hpMotor: 709,
      whp: 603,
      torqueNm: 894,
      ceroACien: 3.2,
      badge: 'Base Colita'
    },
    {
      piloto: 'Taller Colita',
      auto: 'Ford Mustang GT (Coyote 5.0)',
      mods: 'Escape + Repro Stg 1 + E85',
      traccion: 'RWD',
      hpMotor: 557,
      whp: 474,
      torqueNm: 680,
      ceroACien: 3.9,
      badge: 'Base Colita'
    },
    {
      piloto: 'Taller Colita',
      auto: 'Nissan Skyline GT-R R34 (RB26)',
      mods: 'Admisión + Escape + Repro Stg 2',
      traccion: 'AWD',
      hpMotor: 410,
      whp: 328,
      torqueNm: 560,
      ceroACien: 4.1,
      badge: 'Base Colita'
    },
    {
      piloto: 'Taller Colita',
      auto: 'Mitsubishi Lancer Evo IX',
      mods: 'Admisión + Repro Stg 1 + Aligerado',
      traccion: 'AWD',
      hpMotor: 358,
      whp: 296,
      torqueNm: 482,
      ceroACien: 4.1,
      badge: 'Base Colita'
    },
    {
      piloto: 'Taller Colita',
      auto: 'Honda Civic Type R / Si (K20)',
      mods: 'Admisión + Escape + Repro Stg 1',
      traccion: 'FWD',
      hpMotor: 238,
      whp: 209,
      torqueNm: 229,
      ceroACien: 6.1,
      badge: 'Base Colita'
    }
  ];

  // =========================================================================
  // SINTETIZADOR DE MOTOR WEB AUDIO API (cero archivos externos)
  // =========================================================================
  class DynoAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.running = false;
      this.nodes = null;
      this.noiseBuf = null;
      this.lastPop = 0;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          this.ctx = new AC();
        } catch {
          return null;
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.noiseBuf && this.ctx) {
        const len = this.ctx.sampleRate * 1.2;
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuf = buf;
      }
      return this.ctx;
    }

    start(profile, hasTurbo, hasSupercharger, hasExhaust) {
      this.stop();
      if (!this.enabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(hasExhaust ? 0.24 : 0.18, now + 0.14);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, now);
      filter.Q.setValueAtTime(profile === 'rotary' ? 4.2 : profile === 'v8' ? 2.4 : 2.8, now);
      filter.connect(master);

      // Distorsión suave tipo escape
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.makeCurve(hasExhaust ? 28 : 16);
      shaper.connect(filter);

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const oscSub = ctx.createOscillator();
      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      const gSub = ctx.createGain();

      if (profile === 'v8') {
        osc1.type = 'sawtooth';
        osc2.type = 'square';
        oscSub.type = 'triangle';
        g1.gain.value = 0.45;
        g2.gain.value = 0.22;
        gSub.gain.value = 0.42;
      } else if (profile === 'rotary') {
        osc1.type = 'sawtooth';
        osc2.type = 'sawtooth';
        oscSub.type = 'sine';
        g1.gain.value = 0.42;
        g2.gain.value = 0.34;
        gSub.gain.value = 0.16;
      } else if (profile === 'i6') {
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        oscSub.type = 'sine';
        g1.gain.value = 0.40;
        g2.gain.value = 0.32;
        gSub.gain.value = 0.22;
      } else if (profile === 'v6') {
        osc1.type = 'sawtooth';
        osc2.type = 'square';
        oscSub.type = 'triangle';
        g1.gain.value = 0.38;
        g2.gain.value = 0.22;
        gSub.gain.value = 0.24;
      } else if (profile === 'boxer') {
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        oscSub.type = 'sawtooth';
        g1.gain.value = 0.36;
        g2.gain.value = 0.28;
        gSub.gain.value = 0.26;
      } else {
        // i4
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        oscSub.type = 'sine';
        g1.gain.value = 0.38;
        g2.gain.value = 0.24;
        gSub.gain.value = 0.18;
      }

      osc1.connect(g1).connect(shaper);
      osc2.connect(g2).connect(shaper);
      oscSub.connect(gSub).connect(shaper);

      osc1.start(now);
      osc2.start(now);
      oscSub.start(now);

      // LFO para burble de Boxer / V8
      let lfo = null;
      if (profile === 'boxer' || profile === 'v8') {
        lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(profile === 'boxer' ? 14 : 21, now);
        lfoGain.gain.setValueAtTime(profile === 'boxer' ? 0.09 : 0.04, now);
        lfo.connect(lfoGain).connect(master.gain);
        lfo.start(now);
      }

      // Soplido / whine de turbo
      let turboOsc = null;
      let turboGain = null;
      if (hasTurbo) {
        turboOsc = ctx.createOscillator();
        turboOsc.type = 'sine';
        turboGain = ctx.createGain();
        turboGain.gain.setValueAtTime(0.0001, now);
        turboOsc.connect(turboGain).connect(master);
        turboOsc.start(now);
      }

      // Zumbido de supercargador
      let scOsc = null;
      let scGain = null;
      if (hasSupercharger) {
        scOsc = ctx.createOscillator();
        scOsc.type = 'triangle';
        scGain = ctx.createGain();
        scGain.gain.setValueAtTime(0.0001, now);
        scOsc.connect(scGain).connect(master);
        scOsc.start(now);
      }

      this.nodes = { master, filter, osc1, osc2, oscSub, lfo, turboOsc, turboGain, scOsc, scGain, profile };
      this.running = true;
    }

    update(rpm, redline, boostNorm) {
      if (!this.running || !this.nodes || !this.ctx) return;
      const now = this.ctx.currentTime;
      const n = this.nodes;
      const ratio = clamp((rpm - 800) / (redline - 800), 0, 1.05);

      let mult = 1.0;
      let secondMult = 2.0;
      let subMult = 0.5;
      if (n.profile === 'v8') {
        mult = 1.32;
        secondMult = 1.5;
        subMult = 0.5;
      } else if (n.profile === 'rotary') {
        mult = 2.15;
        secondMult = 1.5;
        subMult = 0.75;
      } else if (n.profile === 'i6') {
        mult = 1.5;
        secondMult = 2.0;
        subMult = 0.5;
      } else if (n.profile === 'v6') {
        mult = 1.45;
        secondMult = 1.98;
        subMult = 0.5;
      } else if (n.profile === 'boxer') {
        mult = 1.05;
        secondMult = 1.48;
        subMult = 0.52;
      } else {
        mult = 1.0;
        secondMult = 2.0;
        subMult = 0.5;
      }

      const baseHz = Math.max(32, (rpm / 60) * mult * 1.0);
      n.osc1.frequency.setTargetAtTime(baseHz, now, 0.025);
      n.osc2.frequency.setTargetAtTime(baseHz * secondMult, now, 0.025);
      n.oscSub.frequency.setTargetAtTime(baseHz * subMult, now, 0.025);

      const cutoff = 320 + ratio * (n.profile === 'rotary' ? 2800 : 1950);
      n.filter.frequency.setTargetAtTime(cutoff, now, 0.03);

      if (n.turboOsc && n.turboGain) {
        const whineHz = 1650 + boostNorm * 3100;
        n.turboOsc.frequency.setTargetAtTime(whineHz, now, 0.04);
        n.turboGain.gain.setTargetAtTime(0.004 + boostNorm * 0.058, now, 0.05);
      }

      if (n.scOsc && n.scGain) {
        const scHz = 620 + ratio * 2400;
        n.scOsc.frequency.setTargetAtTime(scHz, now, 0.03);
        n.scGain.gain.setTargetAtTime(0.015 + ratio * 0.065, now, 0.04);
      }
    }

    pop(intensity = 1.0) {
      if (!this.enabled || !this.ctx || !this.noiseBuf) return;
      const now = this.ctx.currentTime;
      if (now - this.lastPop < 0.095) return;
      this.lastPop = now;

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(220 + Math.random() * 190, now);
      bp.Q.setValueAtTime(0.9, now);

      const gain = this.ctx.createGain();
      const peak = Math.min(0.42, 0.16 * intensity);
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      src.connect(bp).connect(gain).connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.13);
    }

    bov() {
      if (!this.enabled || !this.ctx || !this.noiseBuf) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(2600, now);
      hp.frequency.exponentialRampToValueAtTime(1100, now + 0.28);
      hp.Q.setValueAtTime(2.6, now);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);

      src.connect(hp).connect(g).connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.32);
    }

    stop() {
      if (!this.nodes || !this.ctx) {
        this.running = false;
        this.nodes = null;
        return;
      }
      const old = this.nodes;
      const now = this.ctx.currentTime;
      try {
        old.master.gain.cancelScheduledValues(now);
        old.master.gain.setTargetAtTime(0.0001, now, 0.05);
        setTimeout(() => {
          try {
            old.osc1.stop();
            old.osc2.stop();
            old.oscSub.stop();
            if (old.lfo) old.lfo.stop();
            if (old.turboOsc) old.turboOsc.stop();
            if (old.scOsc) old.scOsc.stop();
            old.master.disconnect();
          } catch {
            // Ignorar si ya fueron detenidos
          }
        }, 220);
      } catch {
        // Ignorar
      }
      this.running = false;
      this.nodes = null;
    }

    makeCurve(amount) {
      const k = amount;
      const n = 256;
      const curve = new Float32Array(n);
      const deg = Math.PI / 180;
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
      }
      return curve;
    }
  }

  const audio = new DynoAudio();

  // =========================================================================
  // ESTADO GLOBAL
  // =========================================================================
  const state = {
    carId: 'supra-mk4',
    ecu: 0,
    fi: 'none',
    intake: false,
    exhaust: false,
    e85: false,
    lightweight: false,
    ranking: [],
    previousRun: null,
    currentRun: null,
    running: false,
    pullStartTime: 0,
    pullDuration: 3000,
    redlineHold: 520,
    displayRpm: 920,
    displayHp: 0,
    displayBoost: 0,
    squat: 0,
    wheelAngle: 0,
    rollerAngle: 0,
    flamePower: 0,
    shakeAmt: 0,
    particles: [],
    lastFrame: performance.now(),
    sweepRpm: null,
    shiftFlash: 0,
    lastPopFrame: 0
  };

  // DOM refs
  const el = {
    audioToggleBtn: document.getElementById('audioToggleBtn'),
    carSelect: document.getElementById('carSelect'),
    engineTag: document.getElementById('engineTag'),
    specHp: document.getElementById('specHp'),
    specTq: document.getElementById('specTq'),
    specDrive: document.getElementById('specDrive'),
    specWeight: document.getElementById('specWeight'),
    carNote: document.getElementById('carNote'),
    customCarBox: document.getElementById('customCarBox'),
    customName: document.getElementById('customName'),
    customHp: document.getElementById('customHp'),
    customDrive: document.getElementById('customDrive'),
    customInduction: document.getElementById('customInduction'),
    customWeight: document.getElementById('customWeight'),
    modIntake: document.getElementById('modIntake'),
    modExhaust: document.getElementById('modExhaust'),
    modE85: document.getElementById('modE85'),
    modLight: document.getElementById('modLight'),
    tagIntake: document.getElementById('tagIntake'),
    tagExhaust: document.getElementById('tagExhaust'),
    tagEcu: document.getElementById('tagEcu'),
    tagFi: document.getElementById('tagFi'),
    tagE85: document.getElementById('tagE85'),
    fiHint: document.getElementById('fiHint'),
    capNotice: document.getElementById('capNotice'),
    resetModsBtn: document.getElementById('resetModsBtn'),
    runDynoBtn: document.getElementById('runDynoBtn'),
    activeCarTitle: document.getElementById('activeCarTitle'),
    driveBadge: document.getElementById('driveBadge'),
    runStateBadge: document.getElementById('runStateBadge'),
    bayCanvas: document.getElementById('bayCanvas'),
    tachCanvas: document.getElementById('tachCanvas'),
    dynoCanvas: document.getElementById('dynoCanvas'),
    mobRpm: document.getElementById('mobRpm'),
    mobWhp: document.getElementById('mobWhp'),
    mobDrive: document.getElementById('mobDrive'),
    ghostNote: document.getElementById('ghostNote'),
    outWhp: document.getElementById('outWhp'),
    outLoss: document.getElementById('outLoss'),
    outHp: document.getElementById('outHp'),
    outHpDelta: document.getElementById('outHpDelta'),
    outTqNm: document.getElementById('outTqNm'),
    outTqLb: document.getElementById('outTqLb'),
    outZero: document.getElementById('outZero'),
    outWeight: document.getElementById('outWeight'),
    certRankPill: document.getElementById('certRankPill'),
    certCarName: document.getElementById('certCarName'),
    certMods: document.getElementById('certMods'),
    certWhp: document.getElementById('certWhp'),
    certHp: document.getElementById('certHp'),
    certTq: document.getElementById('certTq'),
    certZero: document.getElementById('certZero'),
    verdictText: document.getElementById('verdictText'),
    exportPngBtn: document.getElementById('exportPngBtn'),
    copyResultBtn: document.getElementById('copyResultBtn'),
    actionFeedback: document.getElementById('actionFeedback'),
    rankingBody: document.getElementById('rankingBody'),
    userRankBadge: document.getElementById('userRankBadge')
  };

  // =========================================================================
  // UTILIDADES & FÍSICA CALIBRADA (Cruce exacto en 5,252 RPM)
  // =========================================================================
  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateCarSelect() {
    el.carSelect.innerHTML = '';
    CARS.forEach((car) => {
      const opt = document.createElement('option');
      opt.value = car.id;
      opt.textContent = `${car.name} — ${car.stockHp} HP`;
      el.carSelect.appendChild(opt);
    });
    const customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = 'Otro carro (tu modelo + HP + tracción)';
    el.carSelect.appendChild(customOpt);
    el.carSelect.value = state.carId;
  }

  function getSelectedCar() {
    if (state.carId !== 'custom') {
      return CARS.find((c) => c.id === state.carId) || CARS[0];
    }
    const rawName = (el.customName.value || '').trim();
    const safeName = rawName || 'Auto Personalizado';
    const hp = clamp(Number(el.customHp.value) || 190, 60, 1500);
    const drive = LOSS_BY_DRIVE[el.customDrive.value] ? el.customDrive.value : 'RWD';
    const induction = el.customInduction.value === 'turbo' ? 'turbo' : 'na';
    const weightKg = clamp(Number(el.customWeight.value) || 1380, 700, 2800);
    const peakHpRpm = induction === 'turbo' ? 5800 : 6600;
    const redline = induction === 'turbo' ? 6800 : 7400;
    const peakTqRpm = induction === 'turbo' ? 3700 : 4600;
    const stockTq = Math.round(((hp * RPM_CROSSING) / peakHpRpm) * (induction === 'turbo' ? 1.18 : 1.08));

    return {
      id: 'custom',
      name: safeName,
      shortName: safeName,
      stockHp: hp,
      peakHpRpm,
      stockTq,
      peakTqRpm,
      redline,
      drivetrain: drive,
      weightKg,
      induction,
      shape: 'sedan',
      engineSound: hp >= 360 ? 'v8' : 'i4',
      engineLabel: induction === 'turbo' ? 'CUSTOM TURBO' : 'CUSTOM NA',
      hasWing: false,
      hasScoop: induction === 'turbo',
      bodyTone: '#2b2d35',
      accentTone: '#f0a13a',
      note: 'Curva calibrada según tu HP stock, motor y tracción.'
    };
  }

  function createMonotoneSpline(xs, ys) {
    const n = xs.length;
    const dxs = [];
    const dys = [];
    const ms = [];
    for (let i = 0; i < n - 1; i++) {
      dxs.push(xs[i + 1] - xs[i]);
      dys.push(ys[i + 1] - ys[i]);
      ms.push(dys[i] / dxs[i]);
    }
    const c1s = [ms[0]];
    for (let i = 0; i < ms.length - 1; i++) {
      const m = ms[i];
      const mNext = ms[i + 1];
      if (m * mNext <= 0) {
        c1s.push(0);
      } else {
        const dx = dxs[i];
        const dxNext = dxs[i + 1];
        const common = dx + dxNext;
        c1s.push((3 * common) / ((common + dxNext) / m + (common + dx) / mNext));
      }
    }
    c1s.push(ms[ms.length - 1]);

    const c2s = [];
    const c3s = [];
    for (let i = 0; i < c1s.length - 1; i++) {
      const c1 = c1s[i];
      const m = ms[i];
      const invDx = 1 / dxs[i];
      const common = c1 + c1s[i + 1] - m - m;
      c2s.push((m - c1 - common) * invDx);
      c3s.push(common * invDx * invDx);
    }

    return function evalSpline(x) {
      if (x <= xs[0]) return ys[0];
      if (x >= xs[n - 1]) return ys[n - 1];
      let lo = 0;
      let hi = n - 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (xs[mid] < x) lo = mid + 1;
        else if (xs[mid] > x) hi = mid - 1;
        else return ys[mid];
      }
      const idx = Math.max(0, hi);
      const diff = x - xs[idx];
      return ys[idx] + diff * (c1s[idx] + diff * (c2s[idx] + diff * c3s[idx]));
    };
  }

  function getActiveModsList(car) {
    const list = [];
    if (state.intake) list.push('Admisión');
    if (state.exhaust) list.push('Escape');
    if (state.ecu === 1) list.push('Repro Stg 1');
    if (state.ecu === 2) list.push('Repro Stg 2');
    if (state.fi === 'turbo') list.push(car.induction === 'turbo' ? 'Turbo+IC' : 'Kit Turbo');
    if (state.fi === 'supercharger') list.push(car.induction === 'turbo' ? 'Boost Alto+IC' : 'Supercargador');
    if (state.e85) list.push('E85');
    if (state.lightweight) list.push('Aligerado');
    return list;
  }

  function computeDynoRun(car) {
    const isStockTurbo = car.induction === 'turbo';
    const hasForced = isStockTurbo || state.fi !== 'none';
    const redlineBonus = state.ecu === 2 ? 250 : 0;
    const redline = Math.max(5800, car.redline + redlineBonus);

    let mult = 1.0;
    if (state.intake) mult *= hasForced ? 1.05 : 1.035;
    if (state.exhaust) mult *= hasForced ? 1.07 : 1.05;
    if (state.ecu === 1) mult *= hasForced ? 1.18 : 1.06;
    if (state.ecu === 2) mult *= hasForced ? 1.28 : 1.10;
    if (state.fi === 'turbo') mult *= isStockTurbo ? 1.26 : 1.38;
    if (state.fi === 'supercharger') mult *= isStockTurbo ? 1.32 : 1.30;
    if (state.e85) mult *= hasForced ? 1.14 : 1.07;

    const maxMult = state.e85 ? 2.45 : 2.25;
    let capped = false;
    if (mult > maxMult) {
      mult = maxMult;
      capped = true;
    }

    const tqAtPeakHp = (car.stockHp * RPM_CROSSING) / car.peakHpRpm;
    const safePeakTq = Math.max(car.stockTq, tqAtPeakHp * 1.03);
    const minRpm = 1500;
    const midLow = Math.round(minRpm + (car.peakTqRpm - minRpm) * 0.55);
    const midHigh = Math.round(car.peakTqRpm + (car.peakHpRpm - car.peakTqRpm) * 0.55);
    const tqAtRedline = Math.min(tqAtPeakHp * 0.94, tqAtPeakHp * (car.peakHpRpm / car.redline) * 0.96);

    const anchorsX = [minRpm, midLow, car.peakTqRpm, midHigh, car.peakHpRpm, car.redline];
    const anchorsY = [
      safePeakTq * (isStockTurbo ? 0.52 : 0.68),
      safePeakTq * (isStockTurbo ? 0.84 : 0.88),
      safePeakTq,
      tqAtPeakHp + (safePeakTq - tqAtPeakHp) * 0.52,
      tqAtPeakHp,
      tqAtRedline
    ];

    const cleanX = [];
    const cleanY = [];
    for (let i = 0; i < anchorsX.length; i++) {
      if (i === 0 || anchorsX[i] > cleanX[cleanX.length - 1] + 150) {
        cleanX.push(anchorsX[i]);
        cleanY.push(anchorsY[i]);
      }
    }
    const baseTqFn = createMonotoneSpline(cleanX, cleanY);

    let rawStockPeakHp = 0;
    for (let r = minRpm; r <= car.redline; r += 100) {
      const hpR = (baseTqFn(r) * r) / RPM_CROSSING;
      if (hpR > rawStockPeakHp) rawStockPeakHp = hpR;
    }
    const stockNorm = rawStockPeakHp > 0 ? car.stockHp / rawStockPeakHp : 1;

    const baseLoss = LOSS_BY_DRIVE[car.drivetrain] || 0.15;
    const lossPct = Math.max(0.08, baseLoss - (state.lightweight ? 0.025 : 0));
    const effWeight = Math.max(680, car.weightKg - (state.lightweight ? 85 : 0));

    const points = [];
    let peakHp = 0;
    let peakHpRpm = minRpm;
    let peakTq = 0;
    let peakTqRpm = minRpm;

    for (let rpm = minRpm; rpm <= redline; rpm += 100) {
      const clampedRpm = Math.min(rpm, car.redline);
      let tq = baseTqFn(clampedRpm) * stockNorm;

      if (rpm > car.redline) {
        const overRatio = (rpm - car.redline) / 400;
        tq *= Math.max(0.86, 1 - overRatio * 0.14);
      }

      const norm = (rpm - minRpm) / (redline - minRpm);
      let rpmMod = 1.0;

      if (state.fi === 'turbo' && !isStockTurbo) {
        rpmMod *= 0.86 + 0.19 * smoothstep(2200, 4200, rpm);
      } else if (state.fi === 'turbo' && isStockTurbo) {
        rpmMod *= 0.90 + 0.15 * smoothstep(2600, 4800, rpm);
      } else if (state.fi === 'supercharger') {
        rpmMod *= 1.03 - 0.03 * norm;
      }

      if (state.intake) rpmMod *= 0.985 + 0.03 * norm;
      if (state.exhaust) rpmMod *= 0.985 + 0.035 * norm;

      tq = Math.max(30, tq * mult * rpmMod);
      const hp = (tq * rpm) / RPM_CROSSING;
      const whp = hp * (1 - lossPct);

      points.push({ rpm, tq, hp, whp });
      if (hp > peakHp) {
        peakHp = hp;
        peakHpRpm = rpm;
      }
      if (tq > peakTq) {
        peakTq = tq;
        peakTqRpm = rpm;
      }
    }

    const roundedHp = Math.round(peakHp);
    const roundedWhp = Math.round(peakHp * (1 - lossPct));
    const roundedTqLb = Math.round(peakTq);
    const roundedTqNm = Math.round(peakTq * LBFT_TO_NM);

    const gripFactor = car.drivetrain === 'AWD' ? 0.84 : car.drivetrain === 'RWD' ? 0.95 : 1.03;
    let zeroToHundred = Math.pow(effWeight / Math.max(55, roundedHp), 0.78) * gripFactor * 1.48 + 0.55;
    if (car.drivetrain === 'FWD' && roundedWhp > 290) {
      zeroToHundred += (roundedWhp - 290) * 0.0022;
    }
    if (car.drivetrain === 'RWD' && roundedWhp > 600) {
      zeroToHundred += (roundedWhp - 600) * 0.0009;
    }
    zeroToHundred = clamp(Number(zeroToHundred.toFixed(1)), 2.2, 12.8);

    const crossPt = points.find((p) => p.rpm >= RPM_CROSSING) || null;
    const modsList = getActiveModsList(car);

    const hasTurbo = isStockTurbo || state.fi === 'turbo';
    const hasSupercharger = !isStockTurbo && state.fi === 'supercharger';
    const maxPsi = hasTurbo
      ? (isStockTurbo ? 12 : 9) + state.ecu * 4 + (state.fi === 'turbo' ? 7 : state.fi === 'supercharger' ? 9 : 0) + (state.e85 ? 3 : 0)
      : hasSupercharger
        ? 8 + state.ecu * 2.5 + (state.e85 ? 2 : 0)
        : 0;

    return {
      car,
      points,
      redline,
      minRpm,
      peakHp: roundedHp,
      peakHpRpm,
      whp: roundedWhp,
      peakTqLb: roundedTqLb,
      peakTqNm: roundedTqNm,
      peakTqRpm,
      lossPct,
      weightKg: effWeight,
      zeroToHundred,
      capped,
      crossVal: crossPt ? Math.round(crossPt.hp) : null,
      modsText: modsList.length ? modsList.join(' + ') : 'Stock',
      deltaHp: roundedHp - car.stockHp,
      hasTurbo,
      hasSupercharger,
      hasExhaust: state.exhaust,
      hasE85: state.e85,
      maxPsi
    };
  }

  function interpolatePoint(run, rpm) {
    const pts = run.points;
    if (rpm <= pts[0].rpm) return pts[0];
    if (rpm >= pts[pts.length - 1].rpm) return pts[pts.length - 1];
    for (let i = 0; i < pts.length - 1; i++) {
      if (rpm >= pts[i].rpm && rpm <= pts[i + 1].rpm) {
        const t = (rpm - pts[i].rpm) / (pts[i + 1].rpm - pts[i].rpm);
        return {
          rpm,
          hp: pts[i].hp + (pts[i + 1].hp - pts[i].hp) * t,
          tq: pts[i].tq + (pts[i + 1].tq - pts[i].tq) * t,
          whp: pts[i].whp + (pts[i + 1].whp - pts[i].whp) * t
        };
      }
    }
    return pts[pts.length - 1];
  }

  // =========================================================================
  // RENDERIZADOR DE CABINA DE DYNO (60 fps Canvas)
  // =========================================================================
  function fitCanvasDpr(canvas, aspectH, minH = 140, maxH = 300) {
    const box = canvas.parentElement;
    const cssW = Math.max(110, Math.floor(box.clientWidth || 640));
    const cssH = Math.round(clamp(cssW * aspectH, minH, maxH));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: cssW, h: cssH };
  }

  function spawnExhaustParticle(tx, ty, run, intense = false) {
    const useBlue = run.hasE85;
    const angle = Math.PI + (Math.random() - 0.5) * 0.42;
    const speed = intense ? 115 + Math.random() * 140 : 42 + Math.random() * 68;
    const kind = intense && Math.random() < (run.hasE85 || run.hasExhaust ? 0.72 : 0.45) ? 'flame' : 'smoke';
    state.particles.push({
      x: tx,
      y: ty + (Math.random() - 0.5) * 3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (kind === 'smoke' ? 14 : 4),
      life: 0,
      maxLife: kind === 'flame' ? 0.16 + Math.random() * 0.16 : 0.45 + Math.random() * 0.45,
      size: kind === 'flame' ? 6 + Math.random() * 7 : 5 + Math.random() * 8,
      kind,
      blue: useBlue && Math.random() < 0.75
    });
  }

  function drawBay(dt) {
    const { ctx, w, h } = fitCanvasDpr(el.bayCanvas, 0.30, 118, 222);
    const run = state.currentRun;
    if (!run) return;
    const car = run.car;

    // Fondo de cabina industrial
    ctx.fillStyle = '#0b0d12';
    ctx.fillRect(0, 0, w, h);

    // Paneles acústicos / líneas metálicas sutiles en la pared
    ctx.strokeStyle = 'rgba(255,255,255,0.032)';
    ctx.lineWidth = 1;
    const panelStep = w / 10;
    for (let i = 1; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(i * panelStep, 0);
      ctx.lineTo(i * panelStep, h * 0.76);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(240,161,58,0.08)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.34);
    ctx.lineTo(w, h * 0.34);
    ctx.stroke();

    // Cono de luz superior de cabina
    const lightGrad = ctx.createRadialGradient(w * 0.50, 0, w * 0.04, w * 0.50, h * 0.36, w * 0.52);
    const intensityBoost = state.running ? 0.22 : 0.13;
    lightGrad.addColorStop(0, `rgba(255, 200, 128, ${intensityBoost})`);
    lightGrad.addColorStop(0.55, `rgba(224, 93, 46, ${intensityBoost * 0.28})`);
    lightGrad.addColorStop(1, 'rgba(11, 13, 18, 0)');
    ctx.fillStyle = lightGrad;
    ctx.fillRect(0, 0, w, h);

    // Barra LED de techo
    ctx.fillStyle = 'rgba(255, 226, 178, 0.78)';
    ctx.fillRect(w * 0.34, 4, w * 0.32, 3);

    // Suelo de acero / fosa de rodillos
    const floorY = h * 0.77;
    const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
    floorGrad.addColorStop(0, '#1d222c');
    floorGrad.addColorStop(1, '#0e1015');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, w, h - floorY);

    ctx.strokeStyle = '#3b4354';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();

    // Franja amarilla/ámbar sutil de seguridad
    ctx.strokeStyle = 'rgba(240, 161, 58, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(0, floorY + 2.5);
    ctx.lineTo(w, floorY + 2.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // Escala del auto en la escena (responsive)
    const sx = w / 720;
    const sy = h / 220;
    const scale = Math.min(sx, sy);
    const ox = (w - 720 * scale) * 0.5;
    const oy = floorY - 166 * scale;

    ctx.save();
    const shakeX = (Math.random() - 0.5) * state.shakeAmt * 2.8;
    const shakeY = (Math.random() - 0.5) * state.shakeAmt * 2.0;
    ctx.translate(ox + shakeX, oy + shakeY);
    ctx.scale(scale, scale);

    // Sombra bajo el auto
    const shGrad = ctx.createRadialGradient(360, 166, 20, 360, 166, 210);
    shGrad.addColorStop(0, 'rgba(0,0,0,0.68)');
    shGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shGrad;
    ctx.fillRect(140, 152, 440, 26);

    // Fosa y rodillos dobles
    const driveFront = car.drivetrain === 'FWD' || car.drivetrain === 'AWD';
    const driveRear = car.drivetrain === 'RWD' || car.drivetrain === 'AWD';

    ctx.fillStyle = '#07080b';
    ctx.fillRect(195, 165, 120, 44);
    ctx.fillRect(405, 165, 120, 44);

    drawRoller(ctx, 228, 184, 21, driveRear ? state.rollerAngle : state.rollerAngle * 0.14, driveRear);
    drawRoller(ctx, 282, 184, 21, driveRear ? state.rollerAngle : state.rollerAngle * 0.14, driveRear);
    drawRoller(ctx, 438, 184, 21, driveFront ? state.rollerAngle : state.rollerAngle * 0.14, driveFront);
    drawRoller(ctx, 492, 184, 21, driveFront ? state.rollerAngle : state.rollerAngle * 0.14, driveFront);

    // Correas de amarre (terracotta) tensadas desde el piso al chasis
    const strapVib = state.running ? Math.sin(performance.now() * 0.08) * 1.1 : 0;
    ctx.strokeStyle = '#e05d2e';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(86, 166);
    ctx.lineTo(192, 134 + strapVib);
    ctx.moveTo(632, 166);
    ctx.lineTo(526, 134 - strapVib);
    ctx.stroke();

    // Anclas en el suelo
    ctx.fillStyle = '#5c6475';
    ctx.fillRect(78, 162, 16, 7);
    ctx.fillRect(624, 162, 16, 7);

    // Haz de luz delantera sobre la pared
    const beamGrad = ctx.createLinearGradient(552, 118, 740, 132);
    beamGrad.addColorStop(0, 'rgba(255, 232, 182, 0.36)');
    beamGrad.addColorStop(1, 'rgba(255, 232, 182, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(552, 112);
    ctx.lineTo(745, 76);
    ctx.lineTo(745, 166);
    ctx.lineTo(552, 128);
    ctx.closePath();
    ctx.fill();

    // Squat / pitch dinámico según tracción y torque
    const squatVal = state.squat; // 0..1
    let bodyShiftY = squatVal * 3.8;
    let bodyPitchRad = 0;
    if (car.drivetrain === 'RWD') {
      bodyPitchRad = -squatVal * 0.022; // se agacha atrás, levanta trompa
    } else if (car.drivetrain === 'FWD') {
      bodyPitchRad = squatVal * 0.012; // carga leve al frente / leve asentado
      bodyShiftY = squatVal * 2.2;
    } else {
      bodyPitchRad = -squatVal * 0.010; // AWD se planta completo
      bodyShiftY = squatVal * 4.5;
    }

    // Dibuja carrocería detallada
    ctx.save();
    ctx.translate(360, 132 + bodyShiftY);
    ctx.rotate(bodyPitchRad);
    ctx.translate(-360, -132);
    drawCarSilhouette(ctx, car);
    ctx.restore();

    // Flama del escape (realista azul/naranja)
    const tailX = 166;
    const tailY = 136 + bodyShiftY;
    if (state.flamePower > 0.05) {
      const fLen = (32 + state.flamePower * (run.hasE85 ? 78 : 54)) * (0.85 + Math.random() * 0.32);
      const fWid = 9 + state.flamePower * 8;
      const outer = ctx.createLinearGradient(tailX, tailY, tailX - fLen, tailY);
      if (run.hasE85) {
        outer.addColorStop(0, 'rgba(170, 225, 255, 0.96)');
        outer.addColorStop(0.32, 'rgba(65, 145, 255, 0.88)');
        outer.addColorStop(0.68, 'rgba(255, 140, 42, 0.72)');
        outer.addColorStop(1, 'rgba(224, 70, 20, 0)');
      } else {
        outer.addColorStop(0, 'rgba(255, 244, 185, 0.95)');
        outer.addColorStop(0.45, 'rgba(255, 132, 34, 0.86)');
        outer.addColorStop(1, 'rgba(200, 45, 15, 0)');
      }
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY - fWid * 0.48);
      ctx.quadraticCurveTo(tailX - fLen * 0.55, tailY - fWid * 0.9, tailX - fLen, tailY);
      ctx.quadraticCurveTo(tailX - fLen * 0.55, tailY + fWid * 0.9, tailX, tailY + fWid * 0.48);
      ctx.closePath();
      ctx.fill();

      // Resplandor sobre el piso detrás del escape
      const glow = ctx.createRadialGradient(tailX - 24, tailY + 6, 4, tailX - 24, tailY + 6, 68);
      glow.addColorStop(0, run.hasE85 ? 'rgba(90, 165, 255, 0.42)' : 'rgba(255, 130, 40, 0.36)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(tailX - 95, tailY - 58, 120, 120);
    }

    // Partículas humo / chispas
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = 1 - p.life / p.maxLife;
      const r = p.size * (p.kind === 'smoke' ? 1 + (p.life / p.maxLife) * 1.9 : 1 - (p.life / p.maxLife) * 0.55);
      if (p.kind === 'flame') {
        ctx.fillStyle = p.blue
          ? `rgba(110, 185, 255, ${(alpha * 0.78).toFixed(2)})`
          : `rgba(255, 145, 45, ${(alpha * 0.78).toFixed(2)})`;
      } else {
        ctx.fillStyle = `rgba(180, 175, 168, ${(alpha * 0.28).toFixed(2)})`;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, r), 0, Math.PI * 2);
      ctx.fill();
    }

    // Ruedas con motion blur y freno caliente
    const blurAmt = clamp((state.displayRpm - 1800) / (run.redline - 1800), 0, 1);
    drawWheel(ctx, 255, 136, 31, driveRear ? state.wheelAngle : state.wheelAngle * 0.22, driveRear ? blurAmt : blurAmt * 0.25, car.accentTone, driveRear && state.running);
    drawWheel(ctx, 465, 136, 31, driveFront ? state.wheelAngle : state.wheelAngle * 0.22, driveFront ? blurAmt : blurAmt * 0.25, car.accentTone, driveFront && state.running);

    ctx.restore();
  }

  function drawRoller(ctx, cx, cy, r, angle, isDriven) {
    ctx.save();
    ctx.translate(cx, cy);
    const rg = ctx.createRadialGradient(-4, -4, 3, 0, 0, r);
    rg.addColorStop(0, isDriven ? '#596170' : '#3b414d');
    rg.addColorStop(1, '#1b1e25');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = isDriven ? 'rgba(240, 161, 58, 0.75)' : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.rotate(angle);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (r * 0.35), Math.sin(a) * (r * 0.35));
      ctx.lineTo(Math.cos(a) * (r - 2), Math.sin(a) * (r - 2));
      ctx.stroke();
    }
    ctx.fillStyle = '#0d0f13';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWheel(ctx, cx, cy, r, angle, blurAmt, accent, glowingRotor) {
    ctx.save();
    ctx.translate(cx, cy);

    // Neumático
    ctx.fillStyle = '#111317';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2c313c';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Disco de freno (se ilumina cálido en plena tirada)
    ctx.fillStyle = '#313641';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
    ctx.fill();
    if (glowingRotor && blurAmt > 0.35) {
      ctx.strokeStyle = `rgba(255, 115, 45, ${(blurAmt * 0.65).toFixed(2)})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Caliper
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(-6, 0, 5.5, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.fill();

    // Rayos nítidos vs motion-blur
    ctx.save();
    ctx.rotate(angle);
    if (blurAmt < 0.7) {
      ctx.strokeStyle = `rgba(218, 214, 206, ${(1 - blurAmt * 0.7).toFixed(2)})`;
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (r * 0.68), Math.sin(a) * (r * 0.68));
        ctx.stroke();
      }
    }
    if (blurAmt > 0.18) {
      ctx.strokeStyle = `rgba(225, 220, 210, ${(blurAmt * 0.42).toFixed(2)})`;
      ctx.lineWidth = 5;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.52, a, a + 0.9);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Rin externo + tuerca central
    ctx.strokeStyle = '#9aa3b2';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.69, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#181b22';
    ctx.beginPath();
    ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCarSilhouette(ctx, car) {
    // Paleta metálica sutil para el chasis
    const bodyGrad = ctx.createLinearGradient(0, 56, 0, 148);
    bodyGrad.addColorStop(0, lightenHex(car.bodyTone, 24));
    bodyGrad.addColorStop(0.45, car.bodyTone);
    bodyGrad.addColorStop(1, '#111318');

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.4;

    ctx.beginPath();
    if (car.shape === 'hatch') {
      ctx.moveTo(188, 134);
      ctx.lineTo(192, 82);
      ctx.quadraticCurveTo(202, 58, 232, 58);
      ctx.lineTo(354, 58);
      ctx.lineTo(426, 89);
      ctx.lineTo(526, 98);
      ctx.quadraticCurveTo(548, 102, 548, 134);
      ctx.closePath();
    } else if (car.shape === 'muscle') {
      ctx.moveTo(170, 135);
      ctx.lineTo(176, 99);
      ctx.lineTo(246, 93);
      ctx.lineTo(302, 62);
      ctx.lineTo(384, 62);
      ctx.lineTo(440, 88);
      ctx.lineTo(548, 94);
      ctx.quadraticCurveTo(564, 100, 564, 136);
      ctx.closePath();
    } else if (car.shape === 'sedan') {
      ctx.moveTo(176, 135);
      ctx.lineTo(184, 96);
      ctx.lineTo(240, 91);
      ctx.lineTo(278, 57);
      ctx.lineTo(396, 57);
      ctx.lineTo(444, 90);
      ctx.lineTo(536, 98);
      ctx.quadraticCurveTo(552, 104, 552, 135);
      ctx.closePath();
    } else {
      // coupe
      ctx.moveTo(174, 134);
      ctx.lineTo(182, 100);
      ctx.lineTo(242, 95);
      ctx.lineTo(298, 60);
      ctx.lineTo(386, 60);
      ctx.lineTo(444, 91);
      ctx.lineTo(542, 101);
      ctx.quadraticCurveTo(558, 108, 558, 135);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();

    // Ventanas oscuras con reflejo cálido
    const winGrad = ctx.createLinearGradient(0, 62, 0, 94);
    winGrad.addColorStop(0, '#363f4d');
    winGrad.addColorStop(1, '#12161d');
    ctx.fillStyle = winGrad;
    ctx.beginPath();
    if (car.shape === 'hatch') {
      ctx.moveTo(214, 88);
      ctx.lineTo(234, 64);
      ctx.lineTo(348, 64);
      ctx.lineTo(408, 88);
    } else if (car.shape === 'sedan') {
      ctx.moveTo(254, 88);
      ctx.lineTo(286, 63);
      ctx.lineTo(390, 63);
      ctx.lineTo(430, 88);
    } else {
      ctx.moveTo(258, 89);
      ctx.lineTo(304, 66);
      ctx.lineTo(378, 66);
      ctx.lineTo(426, 89);
    }
    ctx.closePath();
    ctx.fill();

    // Alerón trasero si aplica
    if (car.hasWing) {
      ctx.fillStyle = lightenHex(car.bodyTone, 10);
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1;
      if (car.shape === 'hatch') {
        ctx.fillRect(178, 54, 24, 5);
      } else {
        ctx.fillRect(184, 78, 5, 19);
        ctx.beginPath();
        ctx.moveTo(164, 72);
        ctx.lineTo(208, 76);
        ctx.lineTo(206, 82);
        ctx.lineTo(166, 78);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Toma de aire en cofre (Evo / STI / Turbo)
    if (car.hasScoop) {
      ctx.fillStyle = '#0d0f14';
      ctx.fillRect(468, 86, 22, 6);
      ctx.fillStyle = car.accentTone;
      ctx.fillRect(468, 85, 22, 1.5);
    }

    // Línea lateral de identidad
    ctx.fillStyle = car.accentTone;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(202, 114, 326, 2.8);
    ctx.globalAlpha = 1;

    // Faro delantero y calavera trasera
    ctx.fillStyle = '#ffe9bd';
    ctx.fillRect(536, 108, 18, 5);
    ctx.fillStyle = '#ff4b36';
    ctx.fillRect(175, 104, 13, 6);

    // Tubo de escape metálico
    ctx.fillStyle = '#6f7787';
    ctx.fillRect(164, 132, 14, 6);

    // Huecos de rueda para contraste limpio
    ctx.fillStyle = '#0b0d12';
    ctx.beginPath();
    ctx.arc(255, 136, 35, Math.PI * 0.96, Math.PI * 0.04, false);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(465, 136, 35, Math.PI * 0.96, Math.PI * 0.04, false);
    ctx.fill();
  }

  function lightenHex(hex, delta) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    const r = clamp((n >> 16) + delta, 0, 255);
    const g = clamp(((n >> 8) & 255) + delta, 0, 255);
    const b = clamp((n & 255) + delta, 0, 255);
    return `rgb(${r},${g},${b})`;
  }

  // =========================================================================
  // TACÓMETRO ANALÓGICO/DIGITAL CIRCULAR + SHIFT LIGHT
  // =========================================================================
  function drawTachometer() {
    const { ctx, w, h } = fitCanvasDpr(el.tachCanvas, 0.92, 104, 212);
    const run = state.currentRun;
    if (!run) return;

    ctx.fillStyle = '#0b0d12';
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.54;
    const r = Math.min(w, h) * 0.40;
    const startA = Math.PI * 0.78;
    const endA = Math.PI * 2.22;
    const span = endA - startA;

    const maxScale = Math.ceil(run.redline / 1000) * 1000;
    const ratio = clamp(state.displayRpm / maxScale, 0, 1);
    const redlineStartRatio = (run.redline - 900) / maxScale;

    // Anillo exterior metálico
    ctx.strokeStyle = '#252b36';
    ctx.lineWidth = Math.max(2, r * 0.05);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
    ctx.stroke();

    // Pista base del arco
    ctx.strokeStyle = '#1f2530';
    ctx.lineWidth = Math.max(5, r * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, endA);
    ctx.stroke();

    // Zona redline
    ctx.strokeStyle = 'rgba(224, 72, 46, 0.42)';
    ctx.lineWidth = Math.max(5, r * 0.14);
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA + span * redlineStartRatio, endA);
    ctx.stroke();

    // Progreso luminoso
    const progColor = ratio > redlineStartRatio ? '#ff5133' : '#f0a13a';
    ctx.strokeStyle = progColor;
    ctx.lineWidth = Math.max(5, r * 0.14);
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, startA + span * ratio);
    ctx.stroke();

    // Marcas numéricas (ocultar en tamaño ultra mini para claridad)
    if (w >= 145) {
      const kCount = maxScale / 1000;
      ctx.font = `700 ${Math.max(8, Math.round(r * 0.16))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let k = 0; k <= kCount; k++) {
        const a = startA + span * (k / kCount);
        const tx = cx + Math.cos(a) * (r * 0.72);
        const ty = cy + Math.sin(a) * (r * 0.72);
        ctx.fillStyle = k * 1000 >= run.redline - 900 ? '#ff6a4d' : '#9aa3b2';
        ctx.fillText(String(k), tx, ty);
      }
    }

    // Shift Light LED (parpadea al acercarse al corte)
    const ledR = Math.max(3.5, r * 0.085);
    const ledY = Math.max(ledR + 5, cy - r * 1.0);
    const rpmFrac = state.displayRpm / run.redline;
    let ledColor = '#272c36';
    if (rpmFrac >= 0.94 && state.running) {
      ledColor = state.shiftFlash > 0.5 ? '#ff3b24' : '#ffb84d';
    } else if (rpmFrac >= 0.86) {
      ledColor = '#f0a13a';
    }
    ctx.fillStyle = ledColor;
    ctx.beginPath();
    ctx.arc(cx, ledY, ledR, 0, Math.PI * 2);
    ctx.fill();
    if (rpmFrac >= 0.86) {
      ctx.shadowColor = ledColor;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Aguja analógica
    const nA = startA + span * ratio;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(nA);
    ctx.strokeStyle = '#ff6b38';
    ctx.lineWidth = Math.max(2, r * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.16, 0);
    ctx.lineTo(r * 0.88, 0);
    ctx.stroke();
    ctx.restore();

    // Pivote central
    ctx.fillStyle = '#15181f';
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(5, r * 0.12), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e6e0d5';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Lectura digital RPM / HP / BOOST
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f3efe8';
    ctx.font = `800 ${Math.max(11, Math.round(r * 0.27))}px "JetBrains Mono", monospace`;
    ctx.fillText(Math.round(state.displayRpm).toLocaleString('en-US'), cx, cy + r * 0.44);

    if (w >= 145) {
      ctx.fillStyle = '#f0a13a';
      ctx.font = `700 ${Math.max(8, Math.round(r * 0.15))}px "JetBrains Mono", monospace`;
      const boostTxt = run.hasTurbo || run.hasSupercharger ? ` · ${state.displayBoost.toFixed(1)} PSI` : '';
      ctx.fillText(`${Math.round(state.displayHp)} HP${boostTxt}`, cx, cy + r * 0.72);
    }
  }

  // =========================================================================
  // GRÁFICA TELEMETRÍA EN VIVO (Canvas oscura de alto contraste)
  // =========================================================================
  function drawDynoGraph(run, maxRpmToDraw = null, ghostRun = null, targetCanvas = null, customSize = null) {
    const canvas = targetCanvas || el.dynoCanvas;
    let ctx, w, h;
    if (customSize) {
      ctx = customSize.ctx;
      w = customSize.w;
      h = customSize.h;
    } else {
      const box = canvas.parentElement;
      w = Math.max(260, Math.floor(box.clientWidth || 720));
      h = w < 460 ? 205 : 238;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const ox = customSize ? customSize.x : 0;
    const oy = customSize ? customSize.y : 0;

    ctx.save();
    ctx.translate(ox, oy);

    // Fondo
    ctx.fillStyle = '#0b0d11';
    ctx.fillRect(0, 0, w, h);

    const pad = { top: 22, right: 16, bottom: 28, left: w < 420 ? 38 : 46 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const minRpm = 1500;
    const maxRpm = Math.max(
      run.redline,
      ghostRun && ghostRun.car.id === run.car.id ? ghostRun.redline : 0
    );

    let rawMax = 0;
    run.points.forEach((p) => {
      rawMax = Math.max(rawMax, p.hp, p.tq);
    });
    if (ghostRun && ghostRun.car.id === run.car.id) {
      ghostRun.points.forEach((p) => {
        rawMax = Math.max(rawMax, p.hp, p.tq);
      });
    }
    const stepY = rawMax > 600 ? 150 : rawMax > 340 ? 100 : 50;
    const maxY = Math.max(stepY * 2, Math.ceil((rawMax * 1.15) / stepY) * stepY);

    const xOf = (rpm) => pad.left + ((rpm - minRpm) / (maxRpm - minRpm)) * plotW;
    const yOf = (val) => pad.top + plotH - (val / maxY) * plotH;

    // Grid horizontal
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let v = 0; v <= maxY; v += stepY) {
      const y = yOf(v);
      ctx.strokeStyle = v === 0 ? '#3b4354' : 'rgba(255,255,255,0.065)';
      ctx.lineWidth = v === 0 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();

      ctx.fillStyle = '#7e8797';
      ctx.fillText(String(v), pad.left - 7, y);
    }

    // Grid vertical RPM
    const rpmStep = maxRpm > 7800 ? 1500 : 1000;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let r = 2000; r <= maxRpm; r += rpmStep) {
      const x = xOf(r);
      ctx.strokeStyle = 'rgba(255,255,255,0.055)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = '#7e8797';
      ctx.fillText(`${(r / 1000).toFixed(r % 1000 === 0 ? 0 : 1)}k`, x, pad.top + plotH + 7);
    }

    // Línea exacta de cruce 5,252 RPM
    if (RPM_CROSSING >= minRpm && RPM_CROSSING <= maxRpm) {
      const cx = xOf(RPM_CROSSING);
      ctx.save();
      ctx.strokeStyle = 'rgba(243, 239, 232, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, pad.top);
      ctx.lineTo(cx, pad.top + plotH);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#c8c2b7';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('5,252 RPM', cx, pad.top - 5);
    }

    // Curva fantasma previa
    if (ghostRun && ghostRun.car.id === run.car.id) {
      drawLine(ctx, ghostRun.points, xOf, yOf, 'hp', 'rgba(255,107,56,0.24)', 1.8, [3, 3]);
      drawLine(ctx, ghostRun.points, xOf, yOf, 'tq', 'rgba(240,161,58,0.22)', 1.8, [3, 3]);
    }

    const pts = maxRpmToDraw === null ? run.points : run.points.filter((p) => p.rpm <= maxRpmToDraw);
    if (pts.length > 1) {
      // Gradiente bajo curva HP
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, 'rgba(255, 107, 56, 0.28)');
      grad.addColorStop(1, 'rgba(255, 107, 56, 0.01)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(xOf(pts[0].rpm), yOf(0));
      pts.forEach((p) => ctx.lineTo(xOf(p.rpm), yOf(p.hp)));
      ctx.lineTo(xOf(pts[pts.length - 1].rpm), yOf(0));
      ctx.closePath();
      ctx.fill();

      drawLine(ctx, pts, xOf, yOf, 'whp', '#e6e0d5', 2.0, [6, 5]);
      drawLine(ctx, pts, xOf, yOf, 'tq', '#f0a13a', 2.8, []);
      drawLine(ctx, pts, xOf, yOf, 'hp', '#ff6b38', 3.2, []);

      // Punto cruce 5,252 RPM
      const lastRpm = pts[pts.length - 1].rpm;
      if (lastRpm >= RPM_CROSSING && run.crossVal !== null) {
        const crossPt = run.points.reduce((best, p) =>
          Math.abs(p.rpm - RPM_CROSSING) < Math.abs(best.rpm - RPM_CROSSING) ? p : best
        );
        ctx.beginPath();
        ctx.arc(xOf(RPM_CROSSING), yOf(crossPt.hp), 5, 0, Math.PI * 2);
        ctx.fillStyle = '#fffbf4';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ff6b38';
        ctx.stroke();
      }

      if (maxRpmToDraw === null || maxRpmToDraw >= run.redline - 50) {
        const closePeaks = Math.abs(xOf(run.peakHpRpm) - xOf(run.peakTqRpm)) < 98;
        drawPeakTag(ctx, xOf(run.peakHpRpm), yOf(run.peakHp), '#ff6b38', `${run.peakHp} HP`, w, 'auto', -12);
        drawPeakTag(
          ctx,
          xOf(run.peakTqRpm),
          yOf(run.peakTqLb),
          '#f0a13a',
          `${run.peakTqLb} lb-ft`,
          w,
          run.peakTqRpm < run.peakHpRpm ? 'left' : 'right',
          closePeaks ? 14 : -12
        );
      }
    }

    ctx.restore();
  }

  function drawLine(ctx, pts, xOf, yOf, key, color, width, dash) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(dash);
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const x = xOf(p.rpm);
      const y = yOf(p[key]);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();
  }

  function drawPeakTag(ctx, x, y, color, text, maxW, alignMode = 'auto', dy = -12) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#0b0d11';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = '700 10px "JetBrains Mono", monospace';
    const align = alignMode !== 'auto' ? alignMode : x > maxW - 95 ? 'right' : 'left';
    const tx = align === 'right' ? x - 8 : x + 8;
    const ty = Math.max(15, y + dy);
    const tw = ctx.measureText(text).width;
    const bx = align === 'right' ? tx - tw - 5 : tx - 4;
    ctx.fillStyle = 'rgba(15, 17, 21, 0.9)';
    ctx.fillRect(bx, ty - 7, tw + 9, 14);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, tx, ty);
    ctx.restore();
  }

  // =========================================================================
  // LOOP PRINCIPAL DE ANIMACIÓN (60 fps)
  // =========================================================================
  function loop(now) {
    const dt = Math.min((now - state.lastFrame) / 1000, 0.05);
    state.lastFrame = now;
    const run = state.currentRun;

    if (state.running && run) {
      const elapsed = now - state.pullStartTime;
      const total = state.pullDuration;
      const hold = state.redlineHold;

      if (elapsed < total) {
        const rawT = elapsed / total;
        const eased = 1 - Math.pow(1 - rawT, 1.55);
        const rpm = run.minRpm + (run.redline - run.minRpm) * eased;
        const pt = interpolatePoint(run, rpm);

        state.displayRpm = rpm;
        state.displayHp = pt.hp;
        state.displayBoost = (run.hasTurbo || run.hasSupercharger)
          ? run.maxPsi * smoothstep(2100, 4300, rpm)
          : 0;
        state.sweepRpm = rpm;
        state.squat = clamp(pt.tq / (run.peakTqLb || 1), 0, 1);

        const speedDeg = (rpm / 1000) * 14.5 * dt;
        state.wheelAngle += speedDeg;
        state.rollerAngle -= speedDeg * 1.45;

        const boostNorm = run.maxPsi > 0 ? clamp(state.displayBoost / run.maxPsi, 0, 1) : 0;
        audio.update(rpm, run.redline, boostNorm);

        state.flamePower = rawT > 0.72 ? (rawT - 0.72) * 1.6 : 0;
        state.shakeAmt = rawT > 0.85 ? (rawT - 0.85) * 2.2 : 0.15;
        state.shiftFlash = (now * 0.015) % 1;

        if (Math.random() < (rawT > 0.5 ? 0.65 : 0.25)) {
          spawnExhaustParticle(162, 136, run, rawT > 0.82);
        }

        drawDynoGraph(run, rpm, state.previousRun);
      } else if (elapsed < total + hold) {
        // Rebote en corte + petardeo + flama intensa
        const bounce = Math.sin((elapsed - total) * 0.065) * 210;
        const rpm = run.redline - 95 + bounce;
        state.displayRpm = rpm;
        state.displayHp = run.peakHp;
        state.displayBoost = run.maxPsi;
        state.sweepRpm = null;
        state.squat = 0.85;
        state.flamePower = 0.9 + Math.random() * 0.55;
        state.shakeAmt = 0.95;
        state.shiftFlash = (now * 0.025) % 1;

        if (Math.random() < 0.88) {
          spawnExhaustParticle(162, 136, run, true);
        }
        const popPower = 0.9 + (run.hasExhaust ? 0.45 : 0) + (run.hasE85 ? 0.35 : 0) + (run.hasTurbo ? 0.25 : 0);
        if (bounce < -60) audio.pop(popPower);

        const speedDeg = (rpm / 1000) * 14.5 * dt;
        state.wheelAngle += speedDeg;
        state.rollerAngle -= speedDeg * 1.45;
        audio.update(rpm, run.redline, 1);

        drawDynoGraph(run, null, state.previousRun);
      } else {
        // Cierre limpio de la tirada
        state.running = false;
        state.sweepRpm = null;
        state.flamePower = 0;
        state.shakeAmt = 0;
        audio.stop();
        if (run.hasTurbo) audio.bov();

        el.runDynoBtn.disabled = false;
        el.runDynoBtn.querySelector('span').textContent = '🔥 CORRER OTRA TIRADA';
        el.runStateBadge.textContent = 'LISTA';
        el.runStateBadge.className = 'state-chip is-done';

        renderResults(run);
        drawDynoGraph(run, null, state.previousRun);
        el.ghostNote.hidden = !(state.previousRun && state.previousRun.car.id === run.car.id);
        el.verdictText.textContent = buildVerdict(run);
        renderRanking(run);
      }
    } else if (run) {
      // Respiración en ralentí
      const targetRpm = 900 + Math.sin(now * 0.004) * 28;
      state.displayRpm += (targetRpm - state.displayRpm) * 0.10;
      state.displayHp += (0 - state.displayHp) * 0.08;
      state.displayBoost *= 0.88;
      state.squat *= 0.88;
      state.flamePower *= 0.82;
      state.shakeAmt *= 0.80;
      if (Math.random() < 0.04) {
        spawnExhaustParticle(162, 136, run, false);
      }
    }

    el.mobRpm.textContent = Math.round(state.displayRpm).toLocaleString('en-US');
    drawBay(dt);
    drawTachometer();

    requestAnimationFrame(loop);
  }

  // =========================================================================
  // UI, RANKING, CERTIFICADO & EXPORT PNG
  // =========================================================================
  function refreshModLabels(car) {
    const isStockTurbo = car.induction === 'turbo';
    const hasForced = isStockTurbo || state.fi !== 'none';

    el.tagIntake.textContent = hasForced ? '+5%' : '+3.5%';
    el.tagExhaust.textContent = hasForced ? '+7%' : '+5%';
    el.tagE85.textContent = hasForced ? '+14%' : '+7%';

    if (state.ecu === 0) el.tagEcu.textContent = 'Stock';
    else if (state.ecu === 1) el.tagEcu.textContent = hasForced ? '+18%' : '+6%';
    else el.tagEcu.textContent = hasForced ? '+28% · +250' : '+10% · +250';

    document.querySelectorAll('[data-fi]').forEach((btn) => {
      const val = btn.dataset.fi;
      if (val === 'turbo') btn.textContent = isStockTurbo ? 'Turbo + IC' : 'Turbo + IC';
      if (val === 'supercharger') btn.textContent = isStockTurbo ? 'Boost Alto' : 'Supercarg.';
    });

    if (state.fi === 'none') {
      el.tagFi.textContent = 'Stock';
      el.fiHint.textContent = isStockTurbo
        ? 'Turbo de fábrica: sube a turbo grande o boost alto.'
        : 'Convierte tu NA con kit turbo o supercargador.';
    } else if (state.fi === 'turbo') {
      el.tagFi.textContent = isStockTurbo ? '+26%' : '+38%';
      el.fiHint.textContent = isStockTurbo
        ? 'Turbo más grande + intercooler: pulmón arriba.'
        : 'Kit turbo bolt-on: lag leve y patada desde 3,200 RPM.';
    } else {
      el.tagFi.textContent = isStockTurbo ? '+32%' : '+30%';
      el.fiHint.textContent = isStockTurbo
        ? 'Boost alto + intercooler reforzado para calle/pista.'
        : 'Supercargador: empuje lineal desde bajas RPM.';
    }
  }

  function renderResults(run) {
    const lossLabel = (Math.round(run.lossPct * 1000) / 10).toFixed(1).replace(/\.0$/, '');
    el.activeCarTitle.textContent = run.car.name;
    el.engineTag.textContent = run.car.engineLabel;
    el.driveBadge.textContent = `${run.car.drivetrain} · -${lossLabel}%`;
    el.mobDrive.textContent = `${run.car.drivetrain}`;
    el.mobWhp.textContent = `${run.whp}`;

    el.specHp.textContent = `${run.car.stockHp} HP`;
    el.specTq.textContent = `${Math.round(run.car.stockTq * LBFT_TO_NM)} Nm`;
    el.specDrive.textContent = run.car.drivetrain;
    el.specWeight.textContent = `${run.car.weightKg} kg`;
    el.carNote.textContent = run.car.note;

    el.outWhp.textContent = `${run.whp} WHP`;
    el.outLoss.textContent = `-${lossLabel}% ${run.car.drivetrain}`;
    el.outHp.textContent = `${run.peakHp} HP`;
    el.outHpDelta.textContent =
      run.deltaHp > 0
        ? `+${run.deltaHp} HP @ ${run.peakHpRpm.toLocaleString('en-US')}`
        : `Stock @ ${run.peakHpRpm.toLocaleString('en-US')}`;
    el.outTqNm.textContent = `${run.peakTqNm} Nm`;
    el.outTqLb.textContent = `${run.peakTqLb} lb-ft @ ${run.peakTqRpm.toLocaleString('en-US')}`;
    el.outZero.textContent = `${run.zeroToHundred.toFixed(1)} s`;
    el.outWeight.textContent = `${run.weightKg} kg`;

    // Certificado
    el.certCarName.textContent = run.car.name;
    el.certMods.textContent = run.modsText;
    el.certWhp.textContent = `${run.whp} WHP`;
    el.certHp.textContent = `${run.peakHp} HP`;
    el.certTq.textContent = `${run.peakTqNm} Nm`;
    el.certZero.textContent = `${run.zeroToHundred.toFixed(1)} s`;

    el.capNotice.hidden = !run.capped;
  }

  function buildVerdict(run) {
    if (run.deltaHp === 0) {
      return `Tirada stock verificada: ${run.whp} WHP reales a las llantas (${run.peakHp} HP al motor). El ${run.car.shortName} todavía pide mejoras en el taller.`;
    }
    const pct = Math.round((run.deltaHp / run.car.stockHp) * 100);
    if (run.capped) {
      return `¡Topaste el banco! ${run.whp} WHP (+${pct}%) con el ${run.car.shortName}. Ya toca internos forjados y llanta slick.`;
    }
    if (pct >= 45) {
      return `¡Bestia de calle! +${run.deltaHp} HP (+${pct}%) hasta ${run.whp} WHP reales. Cuidado que eso patina hasta en tercera.`;
    }
    if (pct >= 20) {
      return `Armado sabroso: +${run.deltaHp} HP (+${pct}%) para ${run.whp} WHP en rodillos y 0–100 en ~${run.zeroToHundred.toFixed(1)} s.`;
    }
    return `Mejora limpia de calle: +${run.deltaHp} HP hasta ${run.whp} WHP a las llantas manteniendo fiabilidad.`;
  }

  function updatePreview(resetGhost = false) {
    if (state.running) return;
    if (resetGhost) state.previousRun = null;
    const car = getSelectedCar();
    refreshModLabels(car);
    const run = computeDynoRun(car);
    state.currentRun = run;
    renderResults(run);
    drawDynoGraph(run, null, state.previousRun);
    el.ghostNote.hidden = !(state.previousRun && state.previousRun.car.id === run.car.id);
    renderRanking(run);
    el.runStateBadge.textContent = 'LISTO';
    el.runStateBadge.className = 'state-chip';
  }

  function startDynoPull() {
    if (state.running) return;
    if (state.currentRun) {
      state.previousRun = state.currentRun;
    }

    const car = getSelectedCar();
    const run = computeDynoRun(car);
    state.currentRun = run;
    renderResults(run);

    state.running = true;
    state.pullStartTime = performance.now();
    state.sweepRpm = run.minRpm;
    el.actionFeedback.textContent = '';
    el.runDynoBtn.disabled = true;
    el.runDynoBtn.querySelector('span').textContent = 'TIRANDO EN RODILLOS…';
    el.runStateBadge.textContent = 'EN TIRADA';
    el.runStateBadge.className = 'state-chip is-running';

    audio.start(car.engineSound, run.hasTurbo, run.hasSupercharger, run.hasExhaust);
  }

  function computeRankPosition(run) {
    const all = state.ranking.map((r) => ({ whp: Number(r.whp) || 0, ceroACien: Number(r.ceroACien) || 0, isYou: false }));
    all.push({ whp: run.whp, ceroACien: run.zeroToHundred, isYou: true });
    all.sort((a, b) => b.whp - a.whp || a.ceroACien - b.ceroACien);
    return all.findIndex((x) => x.isYou) + 1;
  }

  async function loadRanking() {
    try {
      const res = await fetch('./ranking.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      state.ranking = Array.isArray(data.entradas) && data.entradas.length ? data.entradas : FALLBACK_RANKING.slice();
    } catch {
      state.ranking = FALLBACK_RANKING.slice();
    }
    renderRanking(state.currentRun);
  }

  function renderRanking(currentRun) {
    const entries = state.ranking.map((item) => ({
      auto: item.auto,
      mods: item.mods,
      traccion: item.traccion,
      whp: Number(item.whp) || 0,
      torqueNm: Number(item.torqueNm) || 0,
      ceroACien: Number(item.ceroACien) || 0,
      badge: item.badge || 'Comunidad',
      isYou: false
    }));

    if (currentRun) {
      entries.push({
        auto: currentRun.car.name,
        mods: currentRun.modsText,
        traccion: currentRun.car.drivetrain,
        whp: currentRun.whp,
        torqueNm: currentRun.peakTqNm,
        ceroACien: currentRun.zeroToHundred,
        badge: 'Tu tirada',
        isYou: true
      });
    }

    entries.sort((a, b) => b.whp - a.whp || a.ceroACien - b.ceroACien);
    const top10 = entries.slice(0, 10);
    const pos = entries.findIndex((e) => e.isYou) + 1;

    if (currentRun && pos > 0) {
      el.userRankBadge.textContent = `Tu tirada: #${pos} (${currentRun.whp} WHP)`;
      el.certRankPill.textContent = `Puesto #${pos}`;
    } else {
      el.userRankBadge.textContent = 'Tu tirada: —';
      el.certRankPill.textContent = 'Puesto —';
    }

    el.rankingBody.innerHTML = top10
      .map((row, idx) => {
        const cls = row.isYou ? 'pill-you' : row.badge === 'Base Colita' ? 'pill-base' : 'pill-community';
        return `<tr class="${row.isYou ? 'row-you' : ''}">
          <td class="rank-num">#${idx + 1}</td>
          <td class="rank-car"><strong>${escapeHtml(row.auto)}</strong><small>${escapeHtml(row.mods)}</small></td>
          <td class="mono">${escapeHtml(row.traccion)}</td>
          <td class="whp-cell">${row.whp} WHP</td>
          <td class="mono">${row.torqueNm} Nm</td>
          <td class="mono">${row.ceroACien.toFixed(1)} s</td>
          <td><span class="pill-badge ${cls}">${escapeHtml(row.badge)}</span></td>
        </tr>`;
      })
      .join('');
  }

  async function copyResultToClipboard() {
    const run = state.currentRun || computeDynoRun(getSelectedCar());
    const text = `🔥 Mi tirada en el Dyno de Colita Estudio: ${run.car.shortName} · ${run.modsText} → ${run.whp} WHP`;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    el.actionFeedback.textContent = copied
      ? `¡Copiado! "${text}" — Pégalo en comentarios de TikTok o YouTube.`
      : text;
  }

  // Exporta una Hoja de Dyno PNG (1200×720) nítida desde Canvas listo para compartir
  function exportDynoPng() {
    const run = state.currentRun || computeDynoRun(getSelectedCar());
    const W = 1200;
    const H = 720;
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const ctx = off.getContext('2d');

    // Fondo dark garage
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#12151c');
    bg.addColorStop(1, '#0a0c10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Resplandor ámbar superior
    const gTop = ctx.createRadialGradient(W * 0.25, 0, 20, W * 0.25, 0, 560);
    gTop.addColorStop(0, 'rgba(240,161,58,0.18)');
    gTop.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gTop;
    ctx.fillRect(0, 0, W, H);

    // Marco
    ctx.strokeStyle = '#333b4a';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Marca CE + encabezado
    ctx.fillStyle = '#e05d2e';
    roundRect(ctx, 50, 48, 52, 52, 12);
    ctx.fill();
    ctx.fillStyle = '#fffbf4';
    ctx.font = '700 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CE', 76, 75);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f0a13a';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('COLITA ESTUDIO · HOJA OFICIAL DE DYNO VIRTUAL', 120, 62);
    ctx.fillStyle = '#f3efe8';
    ctx.font = '700 32px Georgia, serif';
    ctx.fillText(run.car.name, 120, 92);

    // Pill de puesto
    const pos = computeRankPosition(run);
    const pillText = `PUESTO #${pos} TOP 10`;
    ctx.font = '800 16px "JetBrains Mono", monospace';
    const pw = ctx.measureText(pillText).width + 34;
    ctx.fillStyle = '#e05d2e';
    roundRect(ctx, W - 50 - pw, 54, pw, 38, 19);
    ctx.fill();
    ctx.fillStyle = '#fffbf4';
    ctx.textAlign = 'center';
    ctx.fillText(pillText, W - 50 - pw / 2, 74);

    // Mods line
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9aa3b2';
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText(`CONFIG: ${run.modsText}  ·  ${run.car.drivetrain} (-${Math.round(run.lossPct * 100)}%)  ·  ${run.weightKg} kg`, 50, 134);

    // 4 KPI tiles
    const tiles = [
      { k: 'WHP A LAS LLANTAS', v: `${run.whp} WHP`, hero: true },
      { k: 'HP AL MOTOR', v: `${run.peakHp} HP`, hero: false },
      { k: 'TORQUE MÁXIMO', v: `${run.peakTqNm} Nm`, hero: false },
      { k: '0–100 KM/H EST.', v: `${run.zeroToHundred.toFixed(1)} s`, hero: false }
    ];
    const gap = 18;
    const tw = (W - 100 - gap * 3) / 4;
    tiles.forEach((t, i) => {
      const x = 50 + i * (tw + gap);
      ctx.fillStyle = t.hero ? 'rgba(224,93,46,0.22)' : '#171b23';
      ctx.strokeStyle = t.hero ? '#f0a13a' : '#2e3543';
      ctx.lineWidth = t.hero ? 2 : 1.5;
      roundRect(ctx, x, 164, tw, 108, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = t.hero ? '#f8c67e' : '#9aa3b2';
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillText(t.k, x + 18, 194);

      ctx.fillStyle = t.hero ? '#ffbe66' : '#f3efe8';
      ctx.font = '800 34px "JetBrains Mono", monospace';
      ctx.fillText(t.v, x + 18, 238);
    });

    // Gráfica incrustada (exactamente la misma física + cruce 5,252 RPM)
    ctx.strokeStyle = '#2d3442';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 294, W - 100, 342);
    drawDynoGraph(run, null, null, null, { ctx, x: 52, y: 296, w: W - 104, h: 338 });

    // Leyenda compacta en pie
    ctx.fillStyle = '#f0a13a';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('HP = Torque (lb-ft) × RPM / 5,252  ·  Cruce exacto verificado', 50, 668);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#9aa3b2';
    ctx.fillText('COLITA ESTUDIO · @estudioscolita', W - 50, 668);

    const slug = run.car.shortName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const fileName = `colita-dyno-${slug || 'auto'}-${run.whp}whp.png`;

    const dataUrl = off.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    el.actionFeedback.textContent = `¡Hoja guardada! ${fileName} (1200×720 PNG listo para historias y comentarios).`;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // =========================================================================
  // EVENTOS
  // =========================================================================
  function bindEvents() {
    el.audioToggleBtn.addEventListener('click', () => {
      audio.enabled = !audio.enabled;
      el.audioToggleBtn.classList.toggle('is-on', audio.enabled);
      el.audioToggleBtn.setAttribute('aria-pressed', String(audio.enabled));
      el.audioToggleBtn.querySelector('.audio-ico').textContent = audio.enabled ? '🔊' : '🔇';
      el.audioToggleBtn.querySelector('.audio-lbl').textContent = audio.enabled ? 'Sonido' : 'Silencio';
      if (!audio.enabled) audio.stop();
    });

    el.carSelect.addEventListener('change', () => {
      state.carId = el.carSelect.value;
      el.customCarBox.hidden = state.carId !== 'custom';
      updatePreview(true);
    });

    [el.customName, el.customHp, el.customDrive, el.customInduction, el.customWeight].forEach((input) => {
      input.addEventListener('input', () => updatePreview(false));
      input.addEventListener('change', () => updatePreview(false));
    });

    el.modIntake.addEventListener('change', () => {
      state.intake = el.modIntake.checked;
      updatePreview(false);
    });
    el.modExhaust.addEventListener('change', () => {
      state.exhaust = el.modExhaust.checked;
      updatePreview(false);
    });
    el.modE85.addEventListener('change', () => {
      state.e85 = el.modE85.checked;
      updatePreview(false);
    });
    el.modLight.addEventListener('change', () => {
      state.lightweight = el.modLight.checked;
      updatePreview(false);
    });

    document.querySelectorAll('[data-ecu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.ecu = Number(btn.dataset.ecu) || 0;
        document.querySelectorAll('[data-ecu]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updatePreview(false);
      });
    });

    document.querySelectorAll('[data-fi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fi = btn.dataset.fi || 'none';
        document.querySelectorAll('[data-fi]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updatePreview(false);
      });
    });

    el.resetModsBtn.addEventListener('click', () => {
      state.intake = false;
      state.exhaust = false;
      state.ecu = 0;
      state.fi = 'none';
      state.e85 = false;
      state.lightweight = false;
      el.modIntake.checked = false;
      el.modExhaust.checked = false;
      el.modE85.checked = false;
      el.modLight.checked = false;
      document.querySelectorAll('[data-ecu]').forEach((b) => b.classList.toggle('is-active', b.dataset.ecu === '0'));
      document.querySelectorAll('[data-fi]').forEach((b) => b.classList.toggle('is-active', b.dataset.fi === 'none'));
      updatePreview(false);
    });

    el.runDynoBtn.addEventListener('click', startDynoPull);
    el.exportPngBtn.addEventListener('click', exportDynoPng);
    el.copyResultBtn.addEventListener('click', copyResultToClipboard);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.currentRun) {
          drawDynoGraph(state.currentRun, state.sweepRpm, state.previousRun);
        }
      }, 90);
    });
  }

  // Inicialización
  populateCarSelect();
  bindEvents();
  updatePreview(true);
  loadRanking();
  requestAnimationFrame(loop);
})();
