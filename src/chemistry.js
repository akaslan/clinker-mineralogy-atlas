/**
 * Semi-empirical cement chemistry, Bogue phase estimation, Ono petrography,
 * and kiln/mill KPI calculation engine.
 *
 * Scientific basis:
 * - ASTM C150/C150M Annex A1 (Bogue potential phase calculation), Tables 1-2
 * - EN 197-1 clause 5.2.1 (clinker requirements, SR classes); EN 196-2
 * - Hewlett & Liska (2019) Lea's Chemistry of Cement and Concrete; Taylor (1997)
 *   Cement Chemistry (LSF and 1450 °C liquid phase relations)
 * - Stutzman et al. (2014) CCR 61-62: Bogue uncertainty
 * - Ono (1981) / Campbell (1999) Optical microscopy clinker assessment (method origin)
 */

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Solves major clinker oxide percentages (CaO, SiO2, Al2O3, Fe2O3) from
 * chemical moduli (LSF, SM, AM) and minor oxides.
 * Note: Free CaO is a subset of total XRF CaO and is NOT subtracted from 100%.
 */
export function solveOxidesFromModuli({
  lsf = 96,
  sm = 2.45,
  am = 1.55,
  freeCaO = 0.9,
  mgo = 1.9,
  so3 = 0.65,
  na2oeq = 0.62,
  minors = 0.4
}) {
  const nonMajor = mgo + so3 + na2oeq + minors;
  const majorSum = Math.max(80, 100 - nonMajor);
  const k = lsf / 100;
  const denom =
    1 +
    am +
    sm * (am + 1) +
    k * (2.8 * sm * (am + 1) + 1.18 * am + 0.65);

  const fe2o3 = majorSum / Math.max(0.001, denom);
  const al2o3 = am * fe2o3;
  const sio2 = sm * (am + 1) * fe2o3;
  const cao = k * (2.8 * sio2 + 1.18 * al2o3 + 0.65 * fe2o3);

  return {
    cao,
    sio2,
    al2o3,
    fe2o3,
    freeCaO,
    mgo,
    so3,
    na2oeq,
    minors
  };
}

/**
 * Computes LSF, SM, AM, and molar SO3/Alkali sulfatization degree from XRF oxides.
 */
export function computeModuliFromOxides({
  cao,
  sio2,
  al2o3,
  fe2o3,
  so3 = 0.65,
  na2oeq = 0.62
}) {
  const lsfDenom = 2.8 * sio2 + 1.18 * al2o3 + 0.65 * fe2o3;
  const lsf = lsfDenom > 0 ? (100 * cao) / lsfDenom : 0;
  const flux = al2o3 + fe2o3;
  const sm = flux > 0 ? sio2 / flux : 0;
  const am = fe2o3 > 0 ? al2o3 / fe2o3 : 0;
  const sulfatizationDegree = (so3 / 80.06) / Math.max(0.001, na2oeq / 61.98);
  return { lsf, sm, am, sulfatizationDegree };
}

/**
 * Evaluates Bogue clinker composition, Ono petrographic descriptors,
 * semi-empirical plant KPIs, and diagnostic alerts.
 */
export function evaluateClinkerAndCement(rawInput = {}) {
  const mode = rawInput.mode === "oxides" ? "oxides" : "moduli";
  // Hesap tabanı: "clinker" (varsayılan) veya "cement" (ASTM C150 Annex A1 çimento formülü)
  const basis = rawInput.basis === "cement" ? "cement" : "clinker";
  const freeCaOInput = clamp(Number(rawInput.freeCaO ?? 0.9), 0, 8.0);
  const mgo = clamp(Number(rawInput.mgo ?? 1.9), 0, 7.0);
  const so3 = clamp(Number(rawInput.so3 ?? 0.65), 0, 3.0);
  const na2oeq = clamp(Number(rawInput.na2oeq ?? 0.62), 0, 2.2);
  const minors = clamp(Number(rawInput.minors ?? 0.4), 0, 3.0);

  let oxides;
  let moduli;

  if (mode === "oxides") {
    oxides = {
      cao: clamp(Number(rawInput.cao ?? 65.5), 48, 74),
      sio2: clamp(Number(rawInput.sio2 ?? 21.5), 14, 28),
      al2o3: clamp(Number(rawInput.al2o3 ?? 5.2), 1.5, 9.5),
      fe2o3: clamp(Number(rawInput.fe2o3 ?? 3.2), 0.15, 7.0),
      freeCaO: freeCaOInput,
      mgo,
      so3,
      na2oeq,
      minors
    };
    moduli = computeModuliFromOxides(oxides);
  } else {
    const lsf = clamp(Number(rawInput.lsf ?? 96), 82, 108);
    const sm = clamp(Number(rawInput.sm ?? 2.45), 1.6, 4.2);
    const am = clamp(Number(rawInput.am ?? 1.55), 0.45, 5.0);
    oxides = solveOxidesFromModuli({
      lsf,
      sm,
      am,
      freeCaO: freeCaOInput,
      mgo,
      so3,
      na2oeq,
      minors
    });
    moduli = computeModuliFromOxides(oxides);
  }

  const heatingRate = clamp(Number(rawInput.heatingRate ?? 0.8), 0, 1);
  const burningTemp = clamp(Number(rawInput.burningTemp ?? 1450), 1380, 1520);
  const coolingRate = clamp(Number(rawInput.coolingRate ?? 0.78), 0, 1);
  const reducingLevel = clamp(Number(rawInput.reducingLevel ?? 0.0), 0, 1);
  const rawMealCoarseness = clamp(Number(rawInput.rawMealCoarseness ?? 0.12), 0, 1);
  const hydrationStage = clamp(Number(rawInput.hydrationStage ?? 0.0), 0, 1);
  const sulfateBalance = rawInput.sulfateBalance || "optimal";
  const scmPercent = clamp(Number(rawInput.scmPercent ?? 0), 0, 50);

  // Effective CaO after subtracting Free CaO and sulfate-bound CaO
  // Klinker tabanı: SO3'ün alkalilere bağlanan kısmı CaO'dan düşülmez, kalan kısım CaSO4 sayılır.
  // Çimento tabanı (ASTM C150 Annex A1): SO3'ün tamamı CaSO4 (alçı taşı) kabul edilir ve C3S
  // formülünde doğrudan -2.852·SO3 terimi olarak yer alır.
  const so3Alk = Math.min(oxides.so3, 1.292 * oxides.na2oeq);
  const so3Ca = Math.max(0, oxides.so3 - so3Alk);
  const caoEff =
    basis === "cement"
      ? Math.max(0, oxides.cao - oxides.freeCaO)
      : Math.max(0, oxides.cao - oxides.freeCaO - 0.700 * so3Ca);
  const so3Term = basis === "cement" ? 2.852 * oxides.so3 : 0;

  // ASTM C150-18 Annex A1: A/F < 0.64 iken C3S katsayıları değişir
  // (-4.479·Al2O3, -2.859·Fe2O3); A/F = 0.64'te iki formül süreklidir.
  // Kaynak doğrulaması: Gemini + Perplexity + ASTM C150 (ücretli, resmî metin kontrol edilmeli).
  const lowAM = moduli.am < 0.64;
  let c3sBase =
    4.0710 * caoEff -
    7.6024 * oxides.sio2 -
    (lowAM ? 4.479 : 6.7187) * oxides.al2o3 -
    (lowAM ? 2.859 : 1.4297) * oxides.fe2o3 -
    so3Term;
  let c2sBase = 2.8675 * oxides.sio2 - 0.7544 * c3sBase;

  let overlimed = false;
  let overlimeExcessCaO = 0;

  if (c2sBase < 0) {
    overlimed = true;
    const c3sMax = (2.8675 * oxides.sio2) / 0.7544;
    overlimeExcessCaO = Math.max(0, (c3sBase - c3sMax) / 4.0710);
    c3sBase = c3sMax;
    c2sBase = 0;
  } else if (c3sBase < 0) {
    c2sBase = 2.8675 * oxides.sio2;
    c3sBase = 0;
  }

  const c3aBase =
    moduli.am >= 0.64
      ? Math.max(0, 2.6504 * oxides.al2o3 - 1.6920 * oxides.fe2o3)
      : 0;
  const c4afBase =
    moduli.am >= 0.64
      ? 3.0432 * oxides.fe2o3
      : 2.100 * oxides.al2o3 + 1.702 * oxides.fe2o3;

  // Lea & Parker (1935) sıvı faz, 1450 °C: 3.0·A + 2.25·F + min(MgO, 2.0) + K2O + Na2O.
  // (1400 °C için katsayılar 2.95 / 2.20'dir; >%2 MgO periklaz olarak kristalleşir.)
  const liquid1450 =
    3.00 * oxides.al2o3 +
    2.25 * oxides.fe2o3 +
    Math.min(oxides.mgo, 2.0) +
    oxides.na2oeq;

  // Process adjustments: kiln CO reducing conditions & slow cooling C3S -> C2S + f-CaO resorption
  const reducingDecomp =
    reducingLevel > 0 ? Math.min(c3sBase * 0.25, 12.0 * reducingLevel) : 0;
  const slowCoolResorption =
    coolingRate < 0.35
      ? Math.min((c3sBase - reducingDecomp) * 0.12, 4.5 * ((0.35 - coolingRate) / 0.35))
      : 0;
  const totalDecomp = reducingDecomp + slowCoolResorption;

  const c3s = Math.max(0, c3sBase - totalDecomp);
  const c2s = Math.max(0, c2sBase + 0.7544 * totalDecomp);
  const effectiveFreeCaO = clamp(
    oxides.freeCaO + overlimeExcessCaO + 0.2456 * totalDecomp,
    0,
    12.0
  );
  const c3a = c3aBase;
  const c4af = c4afBase;

  // Ono Optical Petrography Metrics
  const aliteSizeUm = clamp(
    20.0 +
      (1.0 - heatingRate) * 28.0 +
      Math.max(0, burningTemp - 1450) * 0.34 -
      Math.max(0, 1450 - burningTemp) * 0.08,
    14,
    72
  );
  const aliteBirefringence = clamp(
    0.004 + clamp((burningTemp - 1380) / 140, 0, 1) * 0.006,
    0.004,
    0.010
  );
  const beliteClusterIndex = clamp(
    rawMealCoarseness * 0.72 + clamp((93 - moduli.lsf) / 15, 0, 1) * 0.28,
    0,
    1
  );
  const beliteRaggedRimIndex = clamp(
    (1 - coolingRate) * 0.85 + reducingLevel * 0.15,
    0,
    1
  );
  const orthorhombicBoost =
    moduli.sulfatizationDegree < 0.85 && oxides.na2oeq > 0.75 ? 0.22 : 0;
  const c3aPrismaticIndex = clamp(
    (1 - coolingRate) * 0.65 +
      clamp((moduli.am - 1.45) / 1.0, 0, 1) * 0.35 +
      orthorhombicBoost,
    0,
    1
  );
  const porosityPct = clamp(
    26.0 - (burningTemp - 1380) * 0.11 - (liquid1450 - 22.0) * 0.45,
    7,
    30
  );

  // Semi-Empirical Plant KPIs
  const aliteCoarsePenalty = Math.max(0, aliteSizeUm - 28.0) * 0.16;
  const rawStrength2d =
    11.5 +
    (c3s - 45.0) * 0.38 +
    (c3a - 6.0) * 0.25 +
    (coolingRate - 0.5) * 4.2 -
    aliteCoarsePenalty -
    Math.max(0, effectiveFreeCaO - 1.5) * 1.4 -
    reducingLevel * 5.0;
  const strength2dMPa = clamp(
    rawStrength2d * (1 - (scmPercent / 100) * 0.78),
    10,
    38
  );

  const rawStrength28d =
    25.0 +
    c3s * 0.36 +
    c2s * 0.32 +
    (coolingRate - 0.5) * 3.2 -
    Math.max(0, aliteSizeUm - 34.0) * 0.12 -
    Math.max(0, effectiveFreeCaO - 1.8) * 1.2 -
    reducingLevel * 4.5;
  const scmRetention = 1 - Math.max(0, scmPercent - 20) * 0.0045;
  const strength28dMPa = clamp(rawStrength28d * scmRetention, 32, 68);

  const grindEnergyKwhT = clamp(
    31.0 +
      Math.max(0, aliteSizeUm - 25.0) * 0.22 +
      Math.max(0, c2s - 15.0) * 0.26 +
      Math.max(0, 18.0 - porosityPct) * 0.52 +
      (1.0 - coolingRate) * 3.8,
    26,
    56
  );

  const soundnessLeChatelierMm = clamp(
    0.8 +
      Math.max(0, effectiveFreeCaO - 1.2) * (2.6 + rawMealCoarseness * 2.2) +
      Math.max(0, oxides.mgo - 3.5) * (1.8 + (1 - coolingRate) * 2.0),
    0.5,
    22.0
  );

  let settingDiagnosis = "normal";
  if (sulfateBalance === "dehydrated_hemihydrate") {
    settingDiagnosis = "false_set_risk";
  } else if (
    sulfateBalance === "undersulfated" ||
    (c3aPrismaticIndex > 0.68 && c3a > 8.5) ||
    (moduli.sulfatizationDegree < 0.70 && oxides.na2oeq > 0.85 && c3a > 7.0)
  ) {
    settingDiagnosis = "flash_set_risk";
  } else if (reducingLevel > 0.55 || c3a < 2.5) {
    settingDiagnosis = "retarded";
  }

  const clinkerCo2 =
    525 + 315 + Math.max(0, burningTemp - 1450) * 0.45;
  const co2KgPerTon =
    (1 - scmPercent / 100) * 0.95 * clinkerCo2 + (scmPercent / 100) * 95;

  // Diagnostic Alerts
  const alerts = [];
  if (overlimed || effectiveFreeCaO > 2.2) {
    alerts.push({
      severity: "danger",
      code: "HIGH_FREE_CAO",
      params: {
        fcao: effectiveFreeCaO.toFixed(1),
        lch: `${Math.round(soundnessLeChatelierMm * 0.85)}–${Math.round(soundnessLeChatelierMm * 1.15)}`
      }
    });
  } else if (effectiveFreeCaO > 1.5) {
    alerts.push({
      severity: "warn",
      code: "MODERATE_FREE_CAO",
      params: { fcao: effectiveFreeCaO.toFixed(2) }
    });
  }

  if (liquid1450 < 20.5) {
    alerts.push({
      severity: "warn",
      code: "LOW_LIQUID",
      params: { liq: liquid1450.toFixed(1) }
    });
  } else if (liquid1450 > 28.5) {
    alerts.push({
      severity: "warn",
      code: "HIGH_LIQUID",
      params: { liq: liquid1450.toFixed(1) }
    });
  }

  if (aliteSizeUm > 42) {
    alerts.push({
      severity: "warn",
      code: "COARSE_ALITE",
      params: { size: Math.round(aliteSizeUm), kwh: grindEnergyKwhT.toFixed(1) }
    });
  }

  if (coolingRate < 0.35) {
    alerts.push({
      severity: "warn",
      code: "SLOW_COOLING",
      params: { c3a: c3a.toFixed(1) }
    });
  }

  if (reducingLevel >= 0.35) {
    alerts.push({
      severity: "danger",
      code: "REDUCING_ATMOSPHERE",
      params: { co: Math.round(reducingLevel * 100) }
    });
  }

  if (settingDiagnosis === "flash_set_risk") {
    alerts.push({ severity: "danger", code: "FLASH_SET" });
  } else if (settingDiagnosis === "false_set_risk") {
    alerts.push({ severity: "warn", code: "FALSE_SET" });
  }

  if (rawMealCoarseness > 0.55) {
    alerts.push({ severity: "warn", code: "COARSE_RAW_MEAL" });
  }

  // MgO: ~%2'nin üstü klinker sıvısına girmez, periklaz (serbest MgO) olarak kristalleşir
  // ve geç dönemde brusite hidratlanarak genleşme yapar (otoklav testi). Sınırlar:
  // EN 197-1 klinker MgO ≤ %5,0; ASTM C150 MgO ≤ %6,0.
  if (oxides.mgo > 5.0) {
    alerts.push({ severity: "danger", code: "HIGH_MGO", params: { mgo: oxides.mgo.toFixed(1) } });
  } else if (oxides.mgo > 4.0) {
    alerts.push({ severity: "warn", code: "MODERATE_MGO", params: { mgo: oxides.mgo.toFixed(1) } });
  }

  if (alerts.length === 0) {
    alerts.push({ severity: "ok", code: "OPTIMAL_CLINKER" });
  }

  return {
    oxides,
    moduli,
    phases: {
      c3s,
      c2s,
      c3a,
      c4af,
      freeCaO: effectiveFreeCaO,
      mgo: oxides.mgo,
      liquid1450
    },
    petrography: {
      aliteSizeUm,
      aliteBirefringence,
      beliteClusterIndex,
      beliteRaggedRimIndex,
      c3aPrismaticIndex,
      porosityPct
    },
    kpis: {
      strength2dMPa,
      strength28dMPa,
      grindEnergyKwhT,
      soundnessLeChatelierMm,
      settingDiagnosis,
      co2KgPerTon
    },
    basis,
    process: {
      heatingRate,
      burningTemp,
      coolingRate,
      reducingLevel,
      rawMealCoarseness,
      hydrationStage,
      sulfateBalance,
      scmPercent
    },
    overlimed,
    alerts
  };
}

export const FACTORY_PRESETS = {
  cem1_ideal: {
    mode: "moduli",
    lsf: 96.0,
    sm: 2.45,
    am: 1.55,
    freeCaO: 0.9,
    mgo: 1.9,
    so3: 0.65,
    na2oeq: 0.60,
    heatingRate: 0.85,
    burningTemp: 1450,
    coolingRate: 0.84,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.12,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  overburned_slow_cool: {
    mode: "moduli",
    lsf: 95.5,
    sm: 2.50,
    am: 1.75,
    freeCaO: 0.5,
    mgo: 2.2,
    so3: 0.55,
    na2oeq: 0.78,
    heatingRate: 0.18,
    burningTemp: 1505,
    coolingRate: 0.16,
    reducingLevel: 0.15,
    rawMealCoarseness: 0.14,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  coarse_raw_meal: {
    mode: "moduli",
    lsf: 93.0,
    sm: 2.85,
    am: 1.50,
    freeCaO: 3.1,
    mgo: 2.1,
    so3: 0.60,
    na2oeq: 0.55,
    heatingRate: 0.62,
    burningTemp: 1395,
    coolingRate: 0.68,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.85,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  sr_low_c3a: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    mode: "moduli",
    lsf: 94.5,
    sm: 2.60,
    am: 0.85,
    freeCaO: 0.8,
    mgo: 1.8,
    so3: 0.50,
    na2oeq: 0.45,
    heatingRate: 0.78,
    burningTemp: 1445,
    coolingRate: 0.82,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.12,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  high_alkali_flash: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    mode: "moduli",
    lsf: 96.2,
    sm: 2.15,
    am: 2.20,
    freeCaO: 1.0,
    mgo: 2.0,
    so3: 0.40,
    na2oeq: 1.25,
    heatingRate: 0.70,
    burningTemp: 1455,
    coolingRate: 0.25,
    reducingLevel: 0.10,
    rawMealCoarseness: 0.16,
    hydrationStage: 0.0,
    sulfateBalance: "undersulfated",
    scmPercent: 0
  },
  // --- Standart tip örnekleri (eğitim amaçlı) ---
  // ASTM C150 çimento tipleri ve EN 197-1 SR sınıfı için Bogue sınırlarına uyan
  // örnek bileşimler. Sınırlar iki bağımsız yapay zekâ taramasıyla (Gemini, Perplexity)
  // çapraz kontrol edildi; resmî ASTM/EN metinleri ücretli olduğundan birincil kaynakla
  // son doğrulama kullanıcıya bırakılmıştır.
  // Not: ASTM Tip IV (C) ve Tip V (B) sınırları, ilgili fiziksel test (hidratasyon ısısı /
  // sülfat genleşmesi) şart koşulursa uygulanmaz.
  astm_type1: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    mode: "moduli", lsf: 95.0, sm: 2.40, am: 1.60,
    freeCaO: 0.9, mgo: 1.9, so3: 0.65, na2oeq: 0.60,
    heatingRate: 0.80, burningTemp: 1450, coolingRate: 0.82, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  astm_type2: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // Orta sülfat dayanımı: C3A <= %8
    mode: "moduli", lsf: 94.0, sm: 2.60, am: 1.40,
    freeCaO: 0.9, mgo: 1.9, so3: 0.60, na2oeq: 0.55,
    heatingRate: 0.80, burningTemp: 1450, coolingRate: 0.82, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  astm_type3: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // Yüksek erken dayanım: yüksek LSF, yüksek C3S
    mode: "moduli", lsf: 98.0, sm: 2.30, am: 1.70,
    freeCaO: 0.9, mgo: 1.9, so3: 0.80, na2oeq: 0.60,
    heatingRate: 0.85, burningTemp: 1455, coolingRate: 0.85, reducingLevel: 0.0,
    rawMealCoarseness: 0.10, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  astm_type4: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // Düşük hidratasyon ısısı: C3S <= %35, C2S >= %40, C3A <= %7
    mode: "moduli", lsf: 83.0, sm: 3.10, am: 1.10,
    freeCaO: 0.8, mgo: 1.8, so3: 0.50, na2oeq: 0.50,
    heatingRate: 0.75, burningTemp: 1440, coolingRate: 0.80, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  astm_type5: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // Yüksek sülfat dayanımı: C3A <= %5, C4AF + 2*C3A <= %25
    mode: "moduli", lsf: 93.0, sm: 2.60, am: 0.80,
    freeCaO: 0.8, mgo: 1.8, so3: 0.50, na2oeq: 0.45,
    heatingRate: 0.78, burningTemp: 1445, coolingRate: 0.82, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  en_cem1_sr3: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // EN 197-1 CEM I-SR3: C3A <= %3
    mode: "moduli", lsf: 94.0, sm: 2.70, am: 0.85,
    freeCaO: 0.8, mgo: 1.8, so3: 0.50, na2oeq: 0.45,
    heatingRate: 0.78, burningTemp: 1445, coolingRate: 0.82, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  // --- Vaka Akademisi senaryoları ---
  false_set_hot_mill: {
    basis: "cement", // çimento tabanı: ASTM C150 Annex A1 (SO3 terimi dahil)
    // Sıcak değirmen: alçıtaşı hemihidrata dehidrate olur (yalancı priz)
    mode: "moduli", lsf: 96.0, sm: 2.45, am: 1.55,
    freeCaO: 0.9, mgo: 1.9, so3: 0.65, na2oeq: 0.60,
    heatingRate: 0.85, burningTemp: 1450, coolingRate: 0.84, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.2, sulfateBalance: "dehydrated_hemihydrate", scmPercent: 0
  },
  reducing_kiln: {
    // İndirgen fırın atmosferi: Fe3+ -> Fe2+, Alit bozunması
    mode: "moduli", lsf: 96.0, sm: 2.45, am: 1.55,
    freeCaO: 0.9, mgo: 1.9, so3: 0.65, na2oeq: 0.60,
    heatingRate: 0.75, burningTemp: 1450, coolingRate: 0.70, reducingLevel: 0.55,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  high_liquid_ring: {
    // Yüksek sıvı faz (> %28.5): halka / kardan adam riski
    mode: "moduli", lsf: 96.0, sm: 2.10, am: 2.30,
    freeCaO: 0.9, mgo: 2.8, so3: 0.65, na2oeq: 0.60,
    heatingRate: 0.85, burningTemp: 1460, coolingRate: 0.84, reducingLevel: 0.0,
    rawMealCoarseness: 0.12, hydrationStage: 0.0, sulfateBalance: "optimal", scmPercent: 0
  },
  lc3_green: {
    mode: "moduli",
    lsf: 96.5,
    sm: 2.40,
    am: 1.60,
    freeCaO: 0.85,
    mgo: 1.8,
    so3: 0.65,
    na2oeq: 0.58,
    heatingRate: 0.82,
    burningTemp: 1450,
    coolingRate: 0.82,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.12,
    hydrationStage: 0.82,
    sulfateBalance: "optimal",
    scmPercent: 40
  },
  steel_slag_expansion: {
    // Çelik cürufu (BOF/EAF): yüksek f-CaO & MgO, yavaş soğumada β→γ-C2S ve hacim genleşmesi
    mode: "moduli",
    lsf: 91.5,
    sm: 2.35,
    am: 1.15,
    freeCaO: 3.4,
    mgo: 4.8,
    so3: 0.45,
    na2oeq: 0.42,
    heatingRate: 0.65,
    burningTemp: 1435,
    coolingRate: 0.22,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.38,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  fayalite_flux_clinker: {
    // Demir silikat (bakır cürufu / fayalit) akı düzelticili düşük AM klinker
    mode: "moduli",
    lsf: 95.5,
    sm: 2.38,
    am: 1.18,
    freeCaO: 0.85,
    mgo: 1.85,
    so3: 0.60,
    na2oeq: 0.55,
    heatingRate: 0.84,
    burningTemp: 1440,
    coolingRate: 0.82,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.12,
    hydrationStage: 0.0,
    sulfateBalance: "optimal",
    scmPercent: 0
  },
  calcined_clay_kaolinite: {
    // Kaolinitçe zengin (%60+) kalsine kil + kalker LC³ sistemi
    mode: "moduli",
    lsf: 96.2,
    sm: 2.42,
    am: 1.62,
    freeCaO: 0.80,
    mgo: 1.80,
    so3: 0.70,
    na2oeq: 0.55,
    heatingRate: 0.84,
    burningTemp: 1450,
    coolingRate: 0.84,
    reducingLevel: 0.0,
    rawMealCoarseness: 0.12,
    hydrationStage: 0.78,
    sulfateBalance: "optimal",
    scmPercent: 45
  }
};
