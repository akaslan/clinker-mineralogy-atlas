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

const idealEval = evaluateClinkerAndCement(FACTORY_PRESETS.cem1_ideal);
const overEval = evaluateClinkerAndCement(FACTORY_PRESETS.overburned_slow_cool);
const coarseEval = evaluateClinkerAndCement(FACTORY_PRESETS.coarse_raw_meal);

assert.ok(overEval.petrography.aliteSizeUm > idealEval.petrography.aliteSizeUm);
assert.ok(overEval.kpis.grindEnergyKwhT > idealEval.kpis.grindEnergyKwhT);
assert.ok(overEval.kpis.strength2dMPa < idealEval.kpis.strength2dMPa);
assert.ok(coarseEval.kpis.soundnessLeChatelierMm > idealEval.kpis.soundnessLeChatelierMm + 5);

// Taylor (1997) 2.0% MgO solubility cap in 1450 C melt & MgO expansion trend
const mgo20 = evaluateClinkerAndCement({ mode: "oxides", cao: 65.5, sio2: 21.5, al2o3: 5.2, fe2o3: 3.2, mgo: 2.0 });
const mgo45 = evaluateClinkerAndCement({ mode: "oxides", cao: 65.5, sio2: 21.5, al2o3: 5.2, fe2o3: 3.2, mgo: 4.5 });
assert.ok(
  Math.abs(mgo20.phases.liquid1450 - mgo45.phases.liquid1450) < 0.001,
  `MgO melt cap failed: 2.0% -> ${mgo20.phases.liquid1450}, 4.5% -> ${mgo45.phases.liquid1450}`
);
assert.ok(mgo45.kpis.soundnessLeChatelierMm > mgo20.kpis.soundnessLeChatelierMm);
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
assert.equal(I18N.tr.ACADEMY_CASES.length, 4);

const trSerialized = JSON.stringify(I18N.tr);
assert.ok(!/farina/i.test(trSerialized), "Found legacy 'farina' term in Turkish I18N");
assert.ok(!/iridosan/i.test(trSerialized), "Found typo 'iridosan' in Turkish I18N");
assert.ok(!/söndürme soğutma/i.test(trSerialized), "Found 'söndürme soğutma' in Turkish I18N");
for (const requiredTerm of [
  "Farin",
  "Kireç Doygunluk Faktörü",
  "Silikat Modülü",
  "Alüminyum Modülü",
  "Alüminoferrit",
  "anzast",
  "Parlatılmış Kesit",
  "TS EN 197-5"
]) {
  assert.ok(trSerialized.includes(requiredTerm), `Missing required Turkish term: ${requiredTerm}`);
}
console.log("   Bilingual parity & terminology audit passed.");

console.log("ALL CHECKS PASSED");
