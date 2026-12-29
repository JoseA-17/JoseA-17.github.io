'use strict';

(() => {
  const LOSS_BY_DRIVE = {
    FWD: 0.12,
    RWD: 0.15,
    AWD: 0.20
  };

  const LBFT_TO_NM = 1.35582;
  const RPM_CROSSING = 5252;

  // Catálogo base de 12 clásicos que encienden debates + opción personalizada.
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
      note: 'Atmosférico de giro alto: poca pérdida FWD y respuesta inmediata en VTEC.'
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
      note: '280 HP de catálogo por el pacto japonés (AWD se come ~20% en rodillos).'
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
      note: 'Rotativo liviano y adicto a girar hasta 8,500 RPM.'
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
      note: 'Boxer turbo con torque parejo y ~20% de pérdida simétrica AWD.'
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
      note: 'Seis en línea con mariposas individuales que grita hasta las 8,000 RPM.'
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
      note: 'Repro Stage 1 y despierta como otro carro gracias al par turbo en medio régimen.'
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
      note: 'V6 atmosférico con buena base RWD; brilla cuando entra aire a presión.'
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
      note: 'Torque americano desde abajo; el cruce en 5,252 RPM se siente como patada.'
    }
  ];

  // Siluetas limpias por tipo de carrocería
  const SHAPES = {
    coupe: {
      body: 'M98 94 L110 75 L150 72 L188 47 L260 47 L306 70 L356 76 L360 95 L98 95 Z',
      win: 'M162 69 L193 52 L252 52 L292 69 Z'
    },
    hatch: {
      body: 'M106 94 L112 52 L144 45 L240 45 L292 69 L352 75 L356 95 L106 95 Z',
      win: 'M128 69 L146 50 L234 50 L276 69 Z'
    },
    sedan: {
      body: 'M96 94 L104 70 L146 67 L172 45 L268 45 L302 68 L354 74 L358 95 L96 95 Z',
      win: 'M158 66 L178 50 L262 50 L289 66 Z'
    },
    muscle: {
      body: 'M94 94 L102 72 L152 68 L184 48 L250 48 L286 68 L358 72 L364 95 L94 95 Z',
      win: 'M162 67 L188 53 L244 53 L276 67 Z'
    }
  };

  // Fallback local si alguien abre index.html con file:// sin servidor HTTP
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

  // Estado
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
    animating: false,
    animId: null,
    wheelAngle: 0,
    rollerAngle: 0,
    sweepRpm: null
  };

  // DOM
  const el = {
    carSelect: document.getElementById('carSelect'),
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
    runStateBadge: document.getElementById('runStateBadge'),
    carSilhouette: document.getElementById('carSilhouette'),
    carWindow: document.getElementById('carWindow'),
    carBodyGroup: document.getElementById('carBodyGroup'),
    wheelRear: document.getElementById('wheelRear'),
    wheelFront: document.getElementById('wheelFront'),
    rollerRearLeft: document.getElementById('rollerRearLeft'),
    rollerRearRight: document.getElementById('rollerRearRight'),
    rollerFrontLeft: document.getElementById('rollerFrontLeft'),
    rollerFrontRight: document.getElementById('rollerFrontRight'),
    exhaustFx: document.getElementById('exhaustFx'),
    svgDriveLabel: document.getElementById('svgDriveLabel'),
    tachProgress: document.getElementById('tachProgress'),
    tachNeedle: document.getElementById('tachNeedle'),
    liveRpm: document.getElementById('liveRpm'),
    liveHp: document.getElementById('liveHp'),
    liveRedline: document.getElementById('liveRedline'),
    canvas: document.getElementById('dynoCanvas'),
    outWhp: document.getElementById('outWhp'),
    outLoss: document.getElementById('outLoss'),
    outHp: document.getElementById('outHp'),
    outHpDelta: document.getElementById('outHpDelta'),
    outTqNm: document.getElementById('outTqNm'),
    outTqLb: document.getElementById('outTqLb'),
    outZero: document.getElementById('outZero'),
    outWeight: document.getElementById('outWeight'),
    verdictText: document.getElementById('verdictText'),
    copyResultBtn: document.getElementById('copyResultBtn'),
    copyFeedback: document.getElementById('copyFeedback'),
    rankingBody: document.getElementById('rankingBody'),
    userRankBadge: document.getElementById('userRankBadge')
  };

  function populateCarSelect() {
    el.carSelect.innerHTML = '';
    CARS.forEach((car) => {
      const opt = document.createElement('option');
      opt.value = car.id;
      opt.textContent = `${car.name} — ${car.stockHp} HP · ${car.drivetrain}`;
      el.carSelect.appendChild(opt);
    });
    const customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = 'Otro carro (escribe tu modelo + HP stock + tracción)';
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
    const stockTq = Math.round((hp * RPM_CROSSING) / peakHpRpm * (induction === 'turbo' ? 1.18 : 1.08));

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
      note: 'Curva estimada automáticamente según tu HP stock, motor y tracción.'
    };
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  // Interpolación cúbica monótona (Fritsch-Carlson) para curvas de torque suaves y realistas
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

  // Simulación física de la curva completa Torque (lb-ft) -> HP = Torque * RPM / 5252 -> WHP
  function computeDynoRun(car) {
    const isStockTurbo = car.induction === 'turbo';
    const hasForced = isStockTurbo || state.fi !== 'none';
    const redlineBonus = state.ecu === 2 ? 250 : 0;
    const redline = Math.max(5800, car.redline + redlineBonus);

    // Multiplicadores acumulables realistas
    let mult = 1.0;
    if (state.intake) mult *= hasForced ? 1.05 : 1.035;
    if (state.exhaust) mult *= hasForced ? 1.07 : 1.05;
    if (state.ecu === 1) mult *= hasForced ? 1.18 : 1.06;
    if (state.ecu === 2) mult *= hasForced ? 1.28 : 1.10;
    if (state.fi === 'turbo') mult *= isStockTurbo ? 1.26 : 1.38;
    if (state.fi === 'supercharger') mult *= isStockTurbo ? 1.32 : 1.30;
    if (state.e85) mult *= hasForced ? 1.14 : 1.07;

    // Techo realista de bloque de calle para evitar cifras absurdas
    const maxMult = state.e85 ? 2.45 : 2.25;
    let capped = false;
    if (mult > maxMult) {
      mult = maxMult;
      capped = true;
    }

    // Anclajes de la curva stock: caída progresiva realista después del pico de HP
    const tqAtPeakHp = (car.stockHp * RPM_CROSSING) / car.peakHpRpm;
    const safePeakTq = Math.max(car.stockTq, tqAtPeakHp * 1.03);
    const minRpm = 1500;
    const midLow = Math.round(minRpm + (car.peakTqRpm - minRpm) * 0.55);
    const midHigh = Math.round(car.peakTqRpm + (car.peakHpRpm - car.peakTqRpm) * 0.55);
    // Para que HP = Tq * RPM / 5252 empiece a bajar después de peakHpRpm, Tq debe caer más rápido que 1/RPM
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

    // Asegura orden estrictamente creciente en X
    const cleanX = [];
    const cleanY = [];
    for (let i = 0; i < anchorsX.length; i++) {
      if (i === 0 || anchorsX[i] > cleanX[cleanX.length - 1] + 150) {
        cleanX.push(anchorsX[i]);
        cleanY.push(anchorsY[i]);
      }
    }
    const baseTqFn = createMonotoneSpline(cleanX, cleanY);

    // Normaliza la curva stock para que su pico exacto de HP coincida con car.stockHp (±1 HP)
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
    const step = 100;

    for (let rpm = minRpm; rpm <= redline; rpm += step) {
      const clampedRpm = Math.min(rpm, car.redline);
      let tq = baseTqFn(clampedRpm) * stockNorm;

      // Ligera caída suave sobre la zona extendida de redline Stage 2
      if (rpm > car.redline) {
        const overRatio = (rpm - car.redline) / 400;
        tq *= Math.max(0.86, 1 - overRatio * 0.14);
      }

      // Perfil de mod según régimen de RPM
      const norm = (rpm - minRpm) / (redline - minRpm);
      let rpmMod = 1.0;

      if (state.fi === 'turbo' && !isStockTurbo) {
        // Kit turbo en NA: leve lag abajo, explosión arriba de 3,200 RPM
        rpmMod *= 0.86 + 0.19 * smoothstep(2200, 4200, rpm);
      } else if (state.fi === 'turbo' && isStockTurbo) {
        // Turbo grande + IC: más pulmón arriba
        rpmMod *= 0.90 + 0.15 * smoothstep(2600, 4800, rpm);
      } else if (state.fi === 'supercharger') {
        // Supercargador: torque instantáneo abajo y lineal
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

    // Fuerza que el último punto sea exactamente redline
    const roundedHp = Math.round(peakHp);
    const roundedWhp = Math.round(peakHp * (1 - lossPct));
    const roundedTqLb = Math.round(peakTq);
    const roundedTqNm = Math.round(peakTq * LBFT_TO_NM);

    // 0-100 km/h estimado realista (peso/potencia + tracción)
    const gripFactor = car.drivetrain === 'AWD' ? 0.84 : car.drivetrain === 'RWD' ? 0.95 : 1.03;
    let zeroToHundred = Math.pow(effWeight / Math.max(55, roundedHp), 0.78) * gripFactor * 1.48 + 0.55;
    if (car.drivetrain === 'FWD' && roundedWhp > 290) {
      zeroToHundred += (roundedWhp - 290) * 0.0022;
    }
    if (car.drivetrain === 'RWD' && roundedWhp > 600) {
      zeroToHundred += (roundedWhp - 600) * 0.0009;
    }
    zeroToHundred = clamp(Number(zeroToHundred.toFixed(1)), 2.2, 12.8);

    // Valor exacto del cruce en 5,252 RPM si entra en rango
    const crossPt = points.find((p) => p.rpm >= RPM_CROSSING) || null;
    const modsList = getActiveModsList(car);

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
      deltaHp: roundedHp - car.stockHp
    };
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function refreshModLabels(car) {
    const isStockTurbo = car.induction === 'turbo';
    const hasForced = isStockTurbo || state.fi !== 'none';

    el.tagIntake.textContent = hasForced ? '+5%' : '+3.5%';
    el.tagExhaust.textContent = hasForced ? '+7%' : '+5%';
    el.tagE85.textContent = hasForced ? '+14%' : '+7%';

    if (state.ecu === 0) el.tagEcu.textContent = 'Stock';
    else if (state.ecu === 1) el.tagEcu.textContent = hasForced ? '+18%' : '+6%';
    else el.tagEcu.textContent = hasForced ? '+28% · +250 RPM' : '+10% · +250 RPM';

    const fiBtns = document.querySelectorAll('[data-fi]');
    fiBtns.forEach((btn) => {
      const val = btn.dataset.fi;
      if (val === 'turbo') btn.textContent = isStockTurbo ? 'Turbo Grande + IC' : 'Turbo + IC';
      if (val === 'supercharger') btn.textContent = isStockTurbo ? 'Boost Alto + IC' : 'Supercargador';
    });

    if (state.fi === 'none') {
      el.tagFi.textContent = 'Stock';
      el.fiHint.textContent = isStockTurbo
        ? 'Ya trae turbo de fábrica: sube a turbo grande o mayor boost con intercooler.'
        : 'Convierte tu motor atmosférico con kit turbo o supercargador realista.';
    } else if (state.fi === 'turbo') {
      el.tagFi.textContent = isStockTurbo ? '+26%' : '+38%';
      el.fiHint.textContent = isStockTurbo
        ? 'Turbo más grande + intercooler: carga un poco más arriba y respira fuerte hasta el corte.'
        : 'Kit turbo bolt-on: leve lag abajo y patada fuerte desde ~3,200 RPM.';
    } else {
      el.tagFi.textContent = isStockTurbo ? '+32%' : '+30%';
      el.fiHint.textContent = isStockTurbo
        ? 'Configuración de boost alto + intercooler reforzado para calle/pista.'
        : 'Supercargador: respuesta instantánea desde bajas RPM sin esperar spool.';
    }
  }

  function updateCarVisuals(car, run) {
    const shape = SHAPES[car.shape] || SHAPES.coupe;
    el.carSilhouette.setAttribute('d', shape.body);
    el.carWindow.setAttribute('d', shape.win);

    el.activeCarTitle.textContent = car.name;
    el.specHp.textContent = `${car.stockHp} HP`;
    el.specTq.textContent = `${Math.round(car.stockTq * LBFT_TO_NM)} Nm`;
    el.specDrive.textContent = car.drivetrain;
    el.specWeight.textContent = `${car.weightKg} kg`;
    el.carNote.textContent = car.note;
    el.liveRedline.textContent = run.redline.toLocaleString('en-US');

    const lossLabel = Math.round(run.lossPct * 1000) / 10;
    el.svgDriveLabel.textContent = `${car.drivetrain} -${lossLabel}%`;
  }

  function renderKpis(run) {
    const lossLabel = (Math.round(run.lossPct * 1000) / 10).toFixed(1).replace(/\.0$/, '');
    el.outWhp.textContent = `${run.whp} WHP`;
    el.outLoss.textContent = `-${lossLabel}% pérdida ${run.car.drivetrain}`;
    el.outHp.textContent = `${run.peakHp} HP`;
    el.outHpDelta.textContent =
      run.deltaHp > 0
        ? `+${run.deltaHp} HP vs stock @ ${run.peakHpRpm.toLocaleString('en-US')} RPM`
        : `Base stock @ ${run.peakHpRpm.toLocaleString('en-US')} RPM`;
    el.outTqNm.textContent = `${run.peakTqNm} Nm`;
    el.outTqLb.textContent = `${run.peakTqLb} lb-ft @ ${run.peakTqRpm.toLocaleString('en-US')} RPM`;
    el.outZero.textContent = `${run.zeroToHundred.toFixed(1)} s`;
    el.outWeight.textContent = `${run.weightKg} kg (${run.car.drivetrain})`;
    el.capNotice.hidden = !run.capped;
  }

  function buildVerdict(run) {
    if (run.deltaHp === 0) {
      return `Tirada stock limpia: ${run.whp} WHP reales a las llantas (${run.peakHp} HP al motor). El ${run.car.shortName} todavía tiene mucho margen en el taller.`;
    }
    const pct = Math.round((run.deltaHp / run.car.stockHp) * 100);
    if (run.capped) {
      return `¡Topaste el banco! ${run.whp} WHP (+${pct}% sobre stock) con el ${run.car.shortName}. Ya pide bloque forjado y llanta semi-slick.`;
    }
    if (pct >= 45) {
      return `¡Bestia de calle! Subiste +${run.deltaHp} HP (+${pct}%) hasta ${run.whp} WHP reales. Cuidado en semáforo que eso patina hasta en tercera.`;
    }
    if (pct >= 20) {
      return `Buen armado: +${run.deltaHp} HP (+${pct}%) para ${run.whp} WHP efectivos en rodillos y 0–100 en ~${run.zeroToHundred.toFixed(1)} s.`;
    }
    return `Mejora limpia y diaria: +${run.deltaHp} HP hasta ${run.whp} WHP a las llantas. Se nota en la curva y mantiene fiabilidad.`;
  }

  function updateTach(rpm, redline, hpNow) {
    const ratio = clamp((rpm - 800) / (redline - 800), 0, 1);
    const angle = -126 + ratio * 252;
    el.tachNeedle.setAttribute('transform', `rotate(${angle.toFixed(1)} 80 86)`);
    const totalLen = 270;
    el.tachProgress.setAttribute('stroke-dashoffset', (totalLen * (1 - ratio)).toFixed(1));
    el.liveRpm.textContent = Math.round(rpm).toLocaleString('en-US');
    el.liveHp.textContent = hpNow !== null ? Math.round(hpNow) : '—';
  }

  function rotateGroup(groupEl, cx, cy, deg) {
    groupEl.setAttribute('transform', `translate(${cx},${cy}) rotate(${deg.toFixed(1)})`);
  }

  // Renderizado de la gráfica Canvas de alta nitidez (responsive DPR)
  function drawChart(run, maxRpmToDraw = null, ghostRun = null) {
    const canvas = el.canvas;
    const box = canvas.parentElement;
    const cssWidth = Math.max(280, Math.floor(box.clientWidth || 720));
    const cssHeight = cssWidth < 480 ? 250 : 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== cssWidth * dpr || canvas.height !== cssHeight * dpr) {
      canvas.width = cssWidth * dpr;
      canvas.height = cssHeight * dpr;
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const pad = {
      top: 24,
      right: 18,
      bottom: 34,
      left: cssWidth < 480 ? 40 : 48
    };
    const plotW = cssWidth - pad.left - pad.right;
    const plotH = cssHeight - pad.top - pad.bottom;

    // Fondo de papel cálido
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    const minRpm = 1500;
    const maxRpm = Math.max(
      run.redline,
      ghostRun && ghostRun.car.id === run.car.id ? ghostRun.redline : 0
    );

    let rawMaxVal = 0;
    run.points.forEach((p) => {
      rawMaxVal = Math.max(rawMaxVal, p.hp, p.tq);
    });
    if (ghostRun && ghostRun.car.id === run.car.id) {
      ghostRun.points.forEach((p) => {
        rawMaxVal = Math.max(rawMaxVal, p.hp, p.tq);
      });
    }
    const stepY = rawMaxVal > 600 ? 150 : rawMaxVal > 340 ? 100 : 50;
    const maxY = Math.max(stepY * 2, Math.ceil((rawMaxVal * 1.14) / stepY) * stepY);

    const xOf = (rpm) => pad.left + ((rpm - minRpm) / (maxRpm - minRpm)) * plotW;
    const yOf = (val) => pad.top + plotH - (val / maxY) * plotH;

    // Grid horizontal
    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let v = 0; v <= maxY; v += stepY) {
      const y = yOf(v);
      ctx.strokeStyle = v === 0 ? '#cbbda8' : '#efe6d8';
      ctx.lineWidth = v === 0 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();

      ctx.fillStyle = '#7b7063';
      ctx.fillText(String(v), pad.left - 7, y);
    }

    // Grid vertical RPM
    const rpmStep = maxRpm > 7800 ? 1500 : 1000;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let r = 2000; r <= maxRpm; r += rpmStep) {
      const x = xOf(r);
      ctx.strokeStyle = '#efe6d8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = '#7b7063';
      ctx.fillText(`${(r / 1000).toFixed(r % 1000 === 0 ? 0 : 1)}k`, x, pad.top + plotH + 8);
    }

    // Línea guía exacta de 5,252 RPM
    if (RPM_CROSSING >= minRpm && RPM_CROSSING <= maxRpm) {
      const cx = xOf(RPM_CROSSING);
      ctx.save();
      ctx.strokeStyle = 'rgba(30, 27, 24, 0.25)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, pad.top);
      ctx.lineTo(cx, pad.top + plotH);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#5a5248';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('5,252 RPM', cx, pad.top - 5);
    }

    // Etiqueta eje X
    ctx.fillStyle = '#8b7e6e';
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('RPM', pad.left + plotW, cssHeight - 2);

    // Curva fantasma (tirada anterior en el mismo auto)
    if (ghostRun && ghostRun.car.id === run.car.id) {
      drawLineSeries(ctx, ghostRun.points, xOf, yOf, 'hp', 'rgba(198,90,46,0.22)', 2, [3, 3]);
      drawLineSeries(ctx, ghostRun.points, xOf, yOf, 'tq', 'rgba(181,118,32,0.20)', 2, [3, 3]);
    }

    // Filtra puntos hasta maxRpmToDraw (para animación en vivo)
    const pts =
      maxRpmToDraw === null
        ? run.points
        : run.points.filter((p) => p.rpm <= maxRpmToDraw);

    if (pts.length > 1) {
      // Relleno sutil bajo HP
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xOf(pts[0].rpm), yOf(0));
      pts.forEach((p) => ctx.lineTo(xOf(p.rpm), yOf(p.hp)));
      ctx.lineTo(xOf(pts[pts.length - 1].rpm), yOf(0));
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, 'rgba(198, 90, 46, 0.16)');
      grad.addColorStop(1, 'rgba(198, 90, 46, 0.01)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // WHP dashed
      drawLineSeries(ctx, pts, xOf, yOf, 'whp', '#1e1b18', 2.2, [6, 5]);
      // Torque (ochre)
      drawLineSeries(ctx, pts, xOf, yOf, 'tq', '#b57620', 3, []);
      // HP motor (terracotta)
      drawLineSeries(ctx, pts, xOf, yOf, 'hp', '#c65a2e', 3.4, []);

      // Punto de cruce exacto 5,252 RPM
      const lastRpm = pts[pts.length - 1].rpm;
      if (lastRpm >= RPM_CROSSING && run.crossVal !== null) {
        const crossPt = run.points.reduce((best, p) =>
          Math.abs(p.rpm - RPM_CROSSING) < Math.abs(best.rpm - RPM_CROSSING) ? p : best
        );
        const px = xOf(RPM_CROSSING);
        const py = yOf(crossPt.hp);
        ctx.beginPath();
        ctx.arc(px, py, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = '#1e1b18';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fffdf8';
        ctx.stroke();
      }

      // Marcadores finales si la tirada ya terminó
      if (maxRpmToDraw === null || maxRpmToDraw >= run.redline - 50) {
        const closePeaks = Math.abs(xOf(run.peakHpRpm) - xOf(run.peakTqRpm)) < 95;
        drawDotLabel(ctx, xOf(run.peakHpRpm), yOf(run.peakHp), '#c65a2e', `${run.peakHp} HP`, cssWidth, 'auto', -11);
        drawDotLabel(
          ctx,
          xOf(run.peakTqRpm),
          yOf(run.peakTqLb),
          '#b57620',
          `${run.peakTqLb} lb-ft`,
          cssWidth,
          run.peakTqRpm < run.peakHpRpm ? 'left' : 'right',
          closePeaks ? 14 : -11
        );
      }
    }
  }

  function drawLineSeries(ctx, pts, xOf, yOf, key, color, width, dash) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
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

  function drawDotLabel(ctx, x, y, color, text, maxW, preferAlign = 'auto', dyOffset = -10) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#fffdf8';
    ctx.stroke();

    ctx.font = '700 10px "JetBrains Mono", monospace';
    const align = preferAlign !== 'auto' ? preferAlign : x > maxW - 100 ? 'right' : 'left';
    const tx = align === 'right' ? x - 8 : x + 8;
    const ty = Math.max(16, y + dyOffset);
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    const w = ctx.measureText(text).width;
    const boxX = align === 'right' ? tx - w - 4 : tx - 4;
    ctx.fillStyle = 'rgba(255, 253, 248, 0.9)';
    ctx.fillRect(boxX, ty - 7, w + 8, 14);
    ctx.fillStyle = color;
    ctx.fillText(text, tx, ty);
    ctx.restore();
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

  function startDynoPull() {
    if (state.animating) return;
    if (state.currentRun) {
      state.previousRun = state.currentRun;
    }

    const car = getSelectedCar();
    const run = computeDynoRun(car);
    state.currentRun = run;
    updateCarVisuals(car, run);

    state.animating = true;
    el.runDynoBtn.disabled = true;
    el.runDynoBtn.querySelector('span').textContent = 'TIRANDO EN RODILLOS…';
    el.runStateBadge.textContent = 'En tirada';
    el.runStateBadge.className = 'state-badge is-running';
    el.copyFeedback.textContent = '';

    const duration = 2700;
    const redlineHold = 420;
    const startTime = performance.now();
    let lastTime = startTime;

    function tick(now) {
      const elapsed = now - startTime;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (elapsed < duration) {
        const rawT = elapsed / duration;
        // Aceleración realista: rápida al inicio, se asienta en altas
        const eased = 1 - Math.pow(1 - rawT, 1.55);
        const rpm = run.minRpm + (run.redline - run.minRpm) * eased;
        state.sweepRpm = rpm;

        const pt = interpolatePoint(run, rpm);
        updateTach(rpm, run.redline, pt.hp);
        drawChart(run, rpm, state.previousRun);

        // Rotación de ruedas y rodillos según tracción
        const speedDeg = (rpm / 1000) * 195 * dt;
        state.wheelAngle += speedDeg;
        state.rollerAngle -= speedDeg * 1.35;

        const driveFront = car.drivetrain === 'FWD' || car.drivetrain === 'AWD';
        const driveRear = car.drivetrain === 'RWD' || car.drivetrain === 'AWD';
        rotateGroup(el.wheelRear, 150, 95, driveRear ? state.wheelAngle : state.wheelAngle * 0.25);
        rotateGroup(el.wheelFront, 310, 95, driveFront ? state.wheelAngle : state.wheelAngle * 0.25);
        rotateGroup(el.rollerRearLeft, 132, 126, driveRear ? state.rollerAngle : state.rollerAngle * 0.1);
        rotateGroup(el.rollerRearRight, 168, 126, driveRear ? state.rollerAngle : state.rollerAngle * 0.1);
        rotateGroup(el.rollerFrontLeft, 292, 126, driveFront ? state.rollerAngle : state.rollerAngle * 0.1);
        rotateGroup(el.rollerFrontRight, 328, 126, driveFront ? state.rollerAngle : state.rollerAngle * 0.1);

        // Sutil squat de chasis bajo carga y vapor/escape
        const squat = clamp((pt.tq / (run.peakTqLb || 1)) * 2.4, 0, 2.6);
        el.carBodyGroup.setAttribute('transform', `translate(0,${squat.toFixed(2)})`);
        el.exhaustFx.setAttribute('opacity', (rawT > 0.55 ? (rawT - 0.55) * 1.9 : 0).toFixed(2));
        el.carBodyGroup.classList.toggle('is-redlining', rawT > 0.92);

        state.animId = requestAnimationFrame(tick);
      } else if (elapsed < duration + redlineHold) {
        // Rebote corto en corte
        const bounce = Math.sin((elapsed - duration) * 0.055) * 180;
        const rpm = run.redline - 90 + bounce;
        updateTach(rpm, run.redline, run.peakHp);
        drawChart(run, null, state.previousRun);
        el.exhaustFx.setAttribute('opacity', '0.95');
        el.carBodyGroup.classList.add('is-redlining');
        state.animId = requestAnimationFrame(tick);
      } else {
        // Final de la tirada
        state.animating = false;
        state.sweepRpm = null;
        el.carBodyGroup.classList.remove('is-redlining');
        el.carBodyGroup.setAttribute('transform', 'translate(0,0)');
        el.exhaustFx.setAttribute('opacity', '0');

        el.runDynoBtn.disabled = false;
        el.runDynoBtn.querySelector('span').textContent = '🔥 CORRER OTRA TIRADA';
        el.runStateBadge.textContent = 'Completada';
        el.runStateBadge.className = 'state-badge is-done';

        updateTach(900, run.redline, run.peakHp);
        drawChart(run, null, state.previousRun);
        renderKpis(run);
        el.verdictText.textContent = buildVerdict(run);
        renderRanking(run);
      }
    }

    state.animId = requestAnimationFrame(tick);
  }

  function updatePreview(resetGhost = false) {
    if (state.animating) return;
    if (resetGhost) state.previousRun = null;
    const car = getSelectedCar();
    refreshModLabels(car);
    const run = computeDynoRun(car);
    state.currentRun = run;
    updateCarVisuals(car, run);
    renderKpis(run);
    drawChart(run, null, state.previousRun);
    updateTach(run.peakHpRpm, run.redline, run.peakHp);
    renderRanking(run);
    el.runStateBadge.textContent = 'Listo';
    el.runStateBadge.className = 'state-badge';
    el.verdictText.innerHTML =
      'Ajusta tus mejoras y pulsa <strong>“CORRER EN DYNO”</strong> para ver la tirada animada en rodillos.';
  }

  async function loadRanking() {
    try {
      const res = await fetch('./ranking.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (Array.isArray(data.entradas) && data.entradas.length > 0) {
        state.ranking = data.entradas;
      } else {
        state.ranking = FALLBACK_RANKING.slice();
      }
    } catch {
      state.ranking = FALLBACK_RANKING.slice();
    }
    renderRanking(state.currentRun);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRanking(currentRun) {
    const baseEntries = state.ranking
      .map((item) => ({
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
      baseEntries.push({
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

    baseEntries.sort((a, b) => b.whp - a.whp || a.ceroACien - b.ceroACien);
    const top10 = baseEntries.slice(0, 10);

    const youIdx = baseEntries.findIndex((x) => x.isYou);
    if (youIdx >= 0) {
      el.userRankBadge.textContent = `Tu tirada: #${youIdx + 1} (${currentRun.whp} WHP)`;
    } else {
      el.userRankBadge.textContent = 'Tu tirada: —';
    }

    el.rankingBody.innerHTML = top10
      .map((row, idx) => {
        const badgeCls = row.isYou
          ? 'pill-you'
          : row.badge === 'Base Colita'
            ? 'pill-base'
            : 'pill-community';
        return `<tr class="${row.isYou ? 'row-you' : ''}">
          <td class="rank-num">#${idx + 1}</td>
          <td class="rank-car"><strong>${escapeHtml(row.auto)}</strong><small>${escapeHtml(row.mods)}</small></td>
          <td class="mono">${escapeHtml(row.traccion)}</td>
          <td class="whp-cell">${row.whp} WHP</td>
          <td class="mono">${row.torqueNm} Nm</td>
          <td class="mono">${row.ceroACien.toFixed(1)} s</td>
          <td><span class="pill-badge ${badgeCls}">${escapeHtml(row.badge)}</span></td>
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

    if (copied) {
      el.copyFeedback.textContent = `¡Copiado! "${text}" — Pégalo en comentarios de TikTok o YouTube.`;
    } else {
      el.copyFeedback.textContent = text;
    }
  }

  function bindEvents() {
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
    el.copyResultBtn.addEventListener('click', copyResultToClipboard);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.currentRun) {
          drawChart(state.currentRun, state.sweepRpm, state.previousRun);
        }
      }, 90);
    });
  }

  // Inicialización
  populateCarSelect();
  bindEvents();
  updatePreview(true);
  loadRanking();
})();
