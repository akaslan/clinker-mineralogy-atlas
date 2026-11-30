import assert from "node:assert/strict";
import {
  solveOxidesFromModuli,
  computeModuliFromOxides,
  evaluateClinkerAndCement,
  FACTORY_PRESETS
} from "../src/chemistry.js";
import {
  buildClinkerSpecimen,
  buildHydrationSpecimen,
  buildScmSpecimen,
  resolveSpecimenAnchors
} from "../src/geometries.js";
import { vertexShader, baseFragmentShader, glowFragmentShader } from "../src/shaders.js";
import { I18N } from "../src/i18n.js";
import {
  RAW_MATERIALS,
  RAW_MATERIAL_CATEGORIES,
  buildRawMaterialSpecimen
} from "../src/raw-materials.js";

console.log("1) Checking Cement Chemistry & Bogue Engine...");
const solved = solveOxidesFromModuli({
  lsf: 96,
  sm: 2.45,
  am: 1.55,
  freeCaO: 1.0,
  mgo: 2.0,
  so3: 0.6,
  na2oeq: 0.6,
  minors: 0.4
});
const sumAll =
  solved.cao +
  solved.sio2 +
  solved.al2o3 +
  solved.fe2o3 +
  solved.mgo +
  solved.so3 +
  solved.na2oeq +
  solved.minors;
assert.ok(
  Math.abs(sumAll - 100.0) <= 0.001,
  `Oxide sum expected 100.0 ± 0.001, got ${sumAll}`
);
const roundTripMod = computeModuliFromOxides(solved);
assert.ok(Math.abs(roundTripMod.lsf - 96) < 0.01);
assert.ok(Math.abs(roundTripMod.sm - 2.45) < 0.01);
assert.ok(Math.abs(roundTripMod.am - 1.55) < 0.01);

const textbook = evaluateClinkerAndCement({
  mode: "oxides",
  cao: 65.5,
  sio2: 21.5,
  al2o3: 5.2,
  fe2o3: 3.2,
  freeCaO: 1.0,
  mgo: 1.8,
  so3: 0.6,
  na2oeq: 0.6,
  coolingRate: 0.78,
  reducingLevel: 0
});
assert.ok(textbook.phases.c3s >= 59 && textbook.phases.c3s <= 61, `Unexpected C3S: ${textbook.phases.c3s}`);
assert.ok(textbook.phases.c2s >= 16 && textbook.phases.c2s <= 19, `Unexpected C2S: ${textbook.phases.c2s}`);
assert.ok(textbook.phases.c3a >= 8.2 && textbook.phases.c3a <= 8.6, `Unexpected C3A: ${textbook.phases.c3a}`);
assert.ok(textbook.phases.c4af >= 9.6 && textbook.phases.c4af <= 9.9, `Unexpected C4AF: ${textbook.phases.c4af}`);
assert.ok(Math.abs(textbook.phases.liquid1450 - 25.2) < 0.2, `Unexpected L1450: ${textbook.phases.liquid1450}`);
// Lea & Parker MgO cap at 2.0% in 1450 °C liquid phase
{
  const m2 = evaluateClinkerAndCement({ mode: "oxides", cao: 65.5, sio2: 21.5, al2o3: 5.2, fe2o3: 3.2, mgo: 2.0, so3: 0.6, na2oeq: 0.6 }).phases.liquid1450;
  const m5 = evaluateClinkerAndCement({ mode: "oxides", cao: 65.5, sio2: 21.5, al2o3: 5.2, fe2o3: 3.2, mgo: 5.0, so3: 0.6, na2oeq: 0.6 }).phases.liquid1450;
  assert.ok(Math.abs(m2 - m5) < 1e-9, `liquid1450 MgO cap failed: mgo=2 (${m2}) vs mgo=5 (${m5})`);
}

const idealEval = evaluateClinkerAndCement(FACTORY_PRESETS.cem1_ideal);
const overEval = evaluateClinkerAndCement(FACTORY_PRESETS.overburned_slow_cool);
const coarseEval = evaluateClinkerAndCement(FACTORY_PRESETS.coarse_raw_meal);

assert.ok(overEval.petrography.aliteSizeUm > idealEval.petrography.aliteSizeUm);
assert.ok(overEval.kpis.grindEnergyKwhT > idealEval.kpis.grindEnergyKwhT);
assert.ok(overEval.kpis.strength2dMPa < idealEval.kpis.strength2dMPa);
assert.ok(coarseEval.kpis.soundnessLeChatelierMm > idealEval.kpis.soundnessLeChatelierMm + 5);
// ASTM C150 A/F < 0.64 dalı: C3S, A/F = 0.64 sınırında sürekli olmalı
{
  const lo = evaluateClinkerAndCement({ ...FACTORY_PRESETS.cem1_ideal, am: 0.6399 }).phases.c3s;
  const hi = evaluateClinkerAndCement({ ...FACTORY_PRESETS.cem1_ideal, am: 0.6401 }).phases.c3s;
  assert.ok(Math.abs(lo - hi) < 0.1, `C3S A/F=0.64 süreksizliği: ${lo} vs ${hi}`);
}

// ASTM C150 / EN 197-1 standart tip örnekleri Bogue sınırlarına uymalı
const stdP = key => evaluateClinkerAndCement(FACTORY_PRESETS[key]).phases;
assert.ok(stdP("astm_type2").c3a <= 8, "ASTM Type II: C3A <= 8");
const t4 = stdP("astm_type4");
assert.ok(t4.c3s <= 35 && t4.c2s >= 40 && t4.c3a <= 7, "ASTM Type IV limits");
const t5 = stdP("astm_type5");
assert.ok(t5.c3a <= 5 && t5.c4af + 2 * t5.c3a <= 25, "ASTM Type V limits");
assert.ok(stdP("astm_type3").c3s > stdP("astm_type1").c3s, "Type III C3S > Type I");
assert.ok(stdP("en_cem1_sr3").c3a <= 3, "EN CEM I-SR3: C3A <= 3");
for (const k of ["astm_type1", "astm_type2", "astm_type3", "astm_type4", "astm_type5", "en_cem1_sr3"]) {
  const e = evaluateClinkerAndCement(FACTORY_PRESETS[k]);
  assert.ok(e.phases.c3s + e.phases.c2s >= 200 / 3, `${k}: EN 197-1 C3S+C2S >= 2/3`);
  assert.ok(e.oxides.cao / e.oxides.sio2 >= 2.0, `${k}: EN 197-1 CaO/SiO2 >= 2.0`);
  assert.ok(I18N.tr.simulator.presets[k] && I18N.en.simulator.presets[k], `${k}: i18n label`);
}
console.log("   Chemistry checks passed.");

console.log("2) Checking 3D Procedural Specimen Builders & Anchors...");
function flattenParams(e) {
  return { ...e.phases, ...e.petrography, ...e.process };
}

function checkFiniteArray(arr, name) {
  for (let i = 0; i < arr.length; i++) {
    assert.ok(Number.isFinite(arr[i]), `Non-finite number in ${name}[${i}]`);
  }
}

const TEST_COUNT = 20000;
const specimens20k = [
  buildClinkerSpecimen(TEST_COUNT, 0xa11ce001, flattenParams(idealEval)),
  buildClinkerSpecimen(TEST_COUNT, 0xb10c0de2, flattenParams(overEval)),
  buildClinkerSpecimen(TEST_COUNT, 0xc311f003, flattenParams(coarseEval)),
  buildHydrationSpecimen(TEST_COUNT, 0xd411f004, flattenParams(evaluateClinkerAndCement({ ...FACTORY_PRESETS.cem1_ideal, hydrationStage: 0.65 }))),
  buildScmSpecimen(TEST_COUNT, 0xe511f005, flattenParams(evaluateClinkerAndCement(FACTORY_PRESETS.lc3_green)))
];

specimens20k.forEach((shape, idx) => {
  assert.equal(shape.position.length, TEST_COUNT * 3);
  assert.equal(shape.meta.length, TEST_COUNT * 4);
  assert.equal(shape.flow.length, TEST_COUNT * 3);
  assert.equal(shape.normal.length, TEST_COUNT * 3);
  checkFiniteArray(shape.position, `spec[${idx}].position`);
  checkFiniteArray(shape.meta, `spec[${idx}].meta`);
  checkFiniteArray(shape.flow, `spec[${idx}].flow`);
  checkFiniteArray(shape.normal, `spec[${idx}].normal`);

  const countsByRegion = new Map();
  for (let i = 0; i < TEST_COUNT; i++) {
    const r = Math.round(shape.meta[i * 4]);
    countsByRegion.set(r, (countsByRegion.get(r) || 0) + 1);
  }
  const annotations = I18N.tr.ANNOTATIONS[idx];
  assert.equal(annotations.length, 6);
  for (const ann of annotations) {
    const cnt = countsByRegion.get(ann.region) || 0;
    assert.ok(cnt >= 50, `Specimen ${idx} region ${ann.region} has too few particles (${cnt})`);
  }
  const anchors = resolveSpecimenAnchors(shape, annotations);
  assert.equal(anchors.length, 6);
  anchors.forEach((a, j) => {
    assert.ok(a.length === 3 && a.every(Number.isFinite), `Invalid anchor in spec ${idx}[${j}]`);
  });
});

// Desktop full-density smoke check (108,000 particles)
const custom108k = buildClinkerSpecimen(108000, 0xca001101, flattenParams(idealEval));
assert.equal(custom108k.position.length, 108000 * 3);
checkFiniteArray(custom108k.position, "custom108k.position");

// Hesap tabanı: çimento tabanı ASTM C150 -2.852·SO3 terimini uygular; klinker tabanı uygulamaz
{
  const p = { ...FACTORY_PRESETS.astm_type1 };
  const cl = evaluateClinkerAndCement({ ...p, basis: "clinker" }).phases;
  const ce = evaluateClinkerAndCement({ ...p, basis: "cement" });
  assert.equal(ce.basis, "cement");
  assert.ok(ce.phases.c3s < cl.c3s, "Cement basis should lower C3S via SO3 term");
  assert.ok(Math.abs(cl.c3s - ce.phases.c3s) < 4, "Basis difference should stay small for SO3 ~0.65");
  assert.equal(evaluateClinkerAndCement({ ...p, basis: undefined }).basis, "clinker", "Default basis is clinker");
  for (const k of ["astm_type1", "astm_type2", "astm_type3", "astm_type4", "astm_type5", "en_cem1_sr3", "false_set_hot_mill", "high_alkali_flash", "sr_low_c3a"]) {
    assert.equal(FACTORY_PRESETS[k].basis, "cement", `${k} should use cement basis`);
  }
  for (const k of ["cem1_ideal", "overburned_slow_cool", "coarse_raw_meal", "reducing_kiln", "high_liquid_ring", "lc3_green"]) {
    assert.notEqual(FACTORY_PRESETS[k].basis, "cement", `${k} should use clinker basis`);
  }
}

// Akademi vakalarının görüntüsü preset sayılarından üretilir; bilimsel olarak beklenen fark görünmeli
{
  const N = 20000;
  const geo = (key, over = {}) => flattenParams(evaluateClinkerAndCement({ ...FACTORY_PRESETS[key], ...over }));
  const regionCount = (shape, r) => {
    let c = 0;
    for (let i = 0; i < N; i++) if (Math.round(shape.meta[i * 4]) === r) c++;
    return c;
  };
  // Tip IV (belitçe zengin) vs Tip I: belit (bölge 1) payı artmalı
  const t1 = buildClinkerSpecimen(N, 7, geo("astm_type1"));
  const t4 = buildClinkerSpecimen(N, 7, geo("astm_type4"));
  assert.ok(regionCount(t4, 1) > regionCount(t1, 1) * 1.4, "Type IV should show a belite-rich microstructure");
  // İndirgen atmosfer: alit kenarında serbest kireç (bölge 4) artmalı
  const base = buildClinkerSpecimen(N, 7, geo("reducing_kiln", { reducingLevel: 0 }));
  const red = buildClinkerSpecimen(N, 7, geo("reducing_kiln"));
  assert.ok(regionCount(red, 4) >= regionCount(base, 4), "Reducing atmosphere should not reduce f-CaO particles");
  // SR3 (düşük C3A) vs yüksek C3A: etrenjit (bölge 2) payı düşük olmalı
  const sr3 = buildHydrationSpecimen(N, 7, geo("en_cem1_sr3", { hydrationStage: 0.6 }));
  const highA = buildHydrationSpecimen(N, 7, geo("high_alkali_flash", { hydrationStage: 0.6, sulfateBalance: "optimal" }));
  assert.ok(regionCount(sr3, 2) < regionCount(highA, 2), "SR3 should have a sparser ettringite network");
  // Yalancı priz: ikincil alçı taşı (bölge 4) payı normal sülfat dengesinden büyük olmalı
  const fs = buildHydrationSpecimen(N, 7, geo("false_set_hot_mill", { hydrationStage: 0.3 }));
  const ok = buildHydrationSpecimen(N, 7, geo("false_set_hot_mill", { hydrationStage: 0.3, sulfateBalance: "optimal" }));
  assert.ok(regionCount(fs, 4) > regionCount(ok, 4) * 1.8, "False set should show abundant gypsum crystals");
  // Ani priz (undersulfated): etrenjit iğnesi değil plaka; yalancı prizden geometrik olarak ayrışmalı
  const flash = buildHydrationSpecimen(N, 7, geo("high_alkali_flash", { hydrationStage: 0.25 }));
  const fsp = buildHydrationSpecimen(N, 7, geo("false_set_hot_mill", { hydrationStage: 0.3 }));
  assert.ok(regionCount(flash, 2) >= 50, "Flash set should still render aluminate hydrate plates");
  assert.ok(regionCount(fsp, 4) > regionCount(flash, 4) * 1.8, "Case 3 (flash) and case 7 (false set) must look different");
  // Tüm aşırı durumlarda dizi taşması/NaN olmamalı (yüksek C3A + tam hidratasyon)
  const stress = buildHydrationSpecimen(N, 7, geo("high_alkali_flash", { hydrationStage: 1.0 }));
  checkFiniteArray(stress.position, "stress.position");
}
console.log("   Geometry & anchor checks passed (20k + 108k).");

console.log("3) Auditing GLSL Shaders (Attributes & Braces)...");
const attrMatches = [...vertexShader.matchAll(/^\s*attribute\s+\w+\s+(\w+)\s*;/gm)].map(m => m[1]);
assert.equal(attrMatches.length, 7, `Expected 7 custom attributes (+position = 8), found ${attrMatches.length}: ${attrMatches.join(", ")}`);
for (const legacy of ["aPosition1", "aPosition2", "aMeta0", "aFlow0", "aNormal0"]) {
  assert.ok(!vertexShader.includes(legacy), `Found legacy symbol ${legacy} in vertexShader`);
}
for (const [name, src] of [["vertexShader", vertexShader], ["baseFragmentShader", baseFragmentShader], ["glowFragmentShader", glowFragmentShader]]) {
  let depth = 0;
  for (const ch of src) {
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    assert.ok(depth >= 0, `Unmatched closing brace in ${name}`);
  }
  assert.equal(depth, 0, `Unbalanced braces in ${name} (remaining depth ${depth})`);
}
console.log("   Shader audit passed (8 total vertex attributes <= 16 limit).");

console.log("4) Auditing Bilingual TR/EN Dictionary Parity...");
function assertSameShape(a, b, path = "root") {
  assert.equal(typeof a, typeof b, `Type mismatch at ${path}`);
  if (Array.isArray(a)) {
    assert.ok(Array.isArray(b), `Expected array at ${path}`);
    assert.equal(a.length, b.length, `Array length mismatch at ${path}: ${a.length} vs ${b.length}`);
    for (let i = 0; i < a.length; i++) {
      assertSameShape(a[i], b[i], `${path}[${i}]`);
    }
  } else if (a && typeof a === "object") {
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    assert.deepEqual(keysA, keysB, `Key mismatch at ${path}`);
    for (const k of keysA) {
      assertSameShape(a[k], b[k], `${path}.${k}`);
    }
  } else if (typeof a === "string") {
    assert.ok(a.trim().length > 0, `Empty TR string at ${path}`);
    assert.ok(b.trim().length > 0, `Empty EN string at ${path}`);
  }
}
assertSameShape(I18N.tr, I18N.en);
assert.equal(I18N.tr.SPECIMENS.length, 5);
assert.equal(I18N.tr.ANNOTATIONS.length, 5);
assert.equal(I18N.tr.ACADEMY_CASES.length, 13);
assert.equal(I18N.en.ACADEMY_CASES.length, 13);
for (const lang of ["tr", "en"]) {
  for (const c of I18N[lang].ACADEMY_CASES) {
    assert.ok(FACTORY_PRESETS[c.presetKey], `${lang}/${c.id}: unknown presetKey ${c.presetKey}`);
    assert.ok(c.specimenIndex >= 0 && c.specimenIndex <= 4, `${lang}/${c.id}: bad specimenIndex`);
    assert.equal(c.options.filter(o => o.correct).length, 1, `${lang}/${c.id}: exactly one correct option`);
  }
  for (const ref of I18N[lang].METHODOLOGY.references) {
    assert.ok(typeof ref.text === "string" && ref.text.length > 10, `${lang}: bad methodology ref text`);
    assert.ok(typeof ref.url === "string" && ref.url.startsWith("https://"), `${lang}: bad methodology ref url`);
  }
}

console.log("5) Auditing 16 Raw Materials & SCMs Library + 3D Builders...");
assert.equal(RAW_MATERIALS.length, 16, `Expected 16 raw materials, got ${RAW_MATERIALS.length}`);
assert.equal(RAW_MATERIAL_CATEGORIES.tr.length, RAW_MATERIAL_CATEGORIES.en.length);
const seenMatIds = new Set();
for (const m of RAW_MATERIALS) {
  assert.ok(!seenMatIds.has(m.id), `Duplicate material id: ${m.id}`);
  seenMatIds.add(m.id);
  assert.equal(m.phaseColors.length, 6, `${m.id}: expected 6 phaseColors`);
  assertSameShape(m.tr, m.en, `RAW_MATERIALS.${m.id}`);
  assert.equal(m.tr.phases.length, 6, `${m.id}: expected 6 TR phase labels`);
  assert.ok(m.tr.references.length >= 2, `${m.id}: expected >= 2 Tier-1 references`);
  for (const ref of m.tr.references) {
    assert.ok(ref.url.startsWith("https://") && !/\s/.test(ref.url), `${m.id}: invalid ref url ${ref.url}`);
  }
  const shape = buildRawMaterialSpecimen(m.id, 6000, 0x51a90042);
  assert.equal(shape.position.length, 6000 * 3);
  assert.equal(shape.meta.length, 6000 * 4);
  checkFiniteArray(shape.position, `rawMat[${m.id}].position`);
  checkFiniteArray(shape.meta, `rawMat[${m.id}].meta`);
  checkFiniteArray(shape.flow, `rawMat[${m.id}].flow`);
  checkFiniteArray(shape.normal, `rawMat[${m.id}].normal`);
  const regs = new Set();
  for (let i = 0; i < 6000; i++) regs.add(Math.round(shape.meta[i * 4]));
  assert.ok(regs.size >= 4, `${m.id}: expected at least 4 populated phase regions, got ${regs.size}`);
}
console.log("   16 raw materials & 3D geometry audit passed.");
// Akademi senaryo preset'leri beklenen uyarıyı üretmeli
{
  const codes = k => evaluateClinkerAndCement(FACTORY_PRESETS[k]).alerts.map(a => a.code);
  assert.ok(codes("high_liquid_ring").includes("HIGH_LIQUID"), "ring preset -> HIGH_LIQUID");
  assert.ok(codes("reducing_kiln").includes("REDUCING_ATMOSPHERE"), "reducing preset -> REDUCING_ATMOSPHERE");
  assert.ok(codes("false_set_hot_mill").includes("FALSE_SET"), "hot mill preset -> FALSE_SET");
}
console.log("   Bilingual parity audit passed.");

console.log("ALL CHECKS PASSED");
