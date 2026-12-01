import "./webgl-check.js";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

import {
  evaluateClinkerAndCement,
  solveOxidesFromModuli,
  computeModuliFromOxides,
  FACTORY_PRESETS
} from "./chemistry.js";
import {
  buildClinkerSpecimen,
  buildHydrationSpecimen,
  buildScmSpecimen,
  resolveSpecimenAnchors
} from "./geometries.js";
import { vertexShader, baseFragmentShader, glowFragmentShader } from "./shaders.js";
import { I18N } from "./i18n.js";
import {
  RAW_MATERIALS,
  RAW_MATERIAL_CATEGORIES,
  buildRawMaterialSpecimen
} from "./raw-materials.js";
import {
  toggleSound,
  isSoundEnabled,
  playMorph,
  playExplode,
  playCaseCorrect,
  playMicroClick
} from "./audio.js";
import { createImageExporter } from "./export-image.js";

const isMobile = matchMedia("(max-width: 760px)").matches;
const isTablet = !isMobile && matchMedia("(max-width: 1100px)").matches;
const PARTICLE_COUNT = isMobile ? 62000 : isTablet ? 86000 : 108000;

function toGeoParams(evalRes) {
  return {
    ...evalRes.phases,
    ...evalRes.petrography,
    ...evalRes.process
  };
}

// Precompute 5 Landmark Microstructures
const evalPresetIdeal = evaluateClinkerAndCement(FACTORY_PRESETS.cem1_ideal);
const evalPresetOverburned = evaluateClinkerAndCement(FACTORY_PRESETS.overburned_slow_cool);
const evalPresetCoarse = evaluateClinkerAndCement(FACTORY_PRESETS.coarse_raw_meal);
const evalPresetHydration = evaluateClinkerAndCement({
  ...FACTORY_PRESETS.cem1_ideal,
  hydrationStage: 0.65
});
const evalPresetScm = evaluateClinkerAndCement(FACTORY_PRESETS.lc3_green);

const SPECIMEN_EVALS = [
  evalPresetIdeal,
  evalPresetOverburned,
  evalPresetCoarse,
  evalPresetHydration,
  evalPresetScm
];

const SPECIMEN_SHAPES = [
  buildClinkerSpecimen(PARTICLE_COUNT, 0xa11ce001, toGeoParams(evalPresetIdeal)),
  buildClinkerSpecimen(PARTICLE_COUNT, 0xb10c0de2, toGeoParams(evalPresetOverburned)),
  buildClinkerSpecimen(PARTICLE_COUNT, 0xc311f003, toGeoParams(evalPresetCoarse)),
  buildHydrationSpecimen(PARTICLE_COUNT, 0xd411f004, toGeoParams(evalPresetHydration)),
  buildScmSpecimen(PARTICLE_COUNT, 0xe511f005, toGeoParams(evalPresetScm))
];

// Application State
let currentLang = "tr";
let currentSpecimenIndex = 0; // 0..4 for presets, or activeStyleId for custom
let activeStyleId = 0;
let activeShapeData = SPECIMEN_SHAPES[0];
let activeEvalResult = SPECIMEN_EVALS[0];
let isCustomSpecimen = false;

let pendingTargetData = null;
let pendingTargetStyleId = 0;
let pendingSpecimenIndex = 0;
let pendingEvalResult = null;
let pendingIsCustom = false;
let pendingCustomCase = null;
let customCaseIdx = null; // akademi vakasından üretilen numune: vaka indeksi
let activeRawMaterial = null;
let pendingRawMaterial = null;
let selectedMaterialCat = "all";
let selectedMaterialId = RAW_MATERIALS[0].id;
const rawMaterialCache = new Map();
let queuedMorph = null;

let morphProgress = 0;
let transitioning = false;

const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let motionPaused = prefersReducedMotion;
let driftEnabled = !prefersReducedMotion;
let simulationTime = 0;
let firstFrame = true;
let lastFrameTime = performance.now();
let renderDirty = true;

let anatomyActive = false;
let annotationPauseBefore = false;
let annotationItems = [];
let annotationLayoutDirty = true;

let isolatedRegion = -1;
let explodeTarget = 0;
let explodeCurrent = 0;
let microscopeTarget = 0;
let microscopeCurrent = 0;
let sliceZ = 0;

let simState = { ...FACTORY_PRESETS.cem1_ideal };
let activeCaseIndex = 0;
const solvedCases = new Set();
const caseAttempted = new Map();

// DOM References
const sceneHost = document.getElementById("scene");
const loader = document.getElementById("loader");
const loaderTitle = document.getElementById("loader-title");
const loaderSub = document.getElementById("loader-sub");
const brandName = document.getElementById("brand-name");
const brandEdition = document.getElementById("brand-edition");
const simulationStatus = document.getElementById("simulation-status");
const stateCopy = document.getElementById("state-copy");

const btnOnoMode = document.getElementById("btn-ono-mode");
const lblOnoMode = document.getElementById("lbl-ono-mode");
const btnExplode = document.getElementById("btn-explode");
const lblExplode = document.getElementById("lbl-explode");
const btnMaterials = document.getElementById("btn-materials");
const lblMaterials = document.getElementById("lbl-materials");
const btnSimulator = document.getElementById("btn-simulator");
const lblSimulator = document.getElementById("lbl-simulator");
const btnAcademy = document.getElementById("btn-academy");
const lblAcademy = document.getElementById("lbl-academy");
const btnLang = document.getElementById("btn-lang");

const onoHud = document.getElementById("ono-hud");
const lblOnoSlice = document.getElementById("lbl-ono-slice");
const onoSliceRange = document.getElementById("ono-slice-range");
const onoSliceVal = document.getElementById("ono-slice-val");
const lblOnoScale = document.getElementById("lbl-ono-scale");
const onoLegend = document.getElementById("ono-legend");

const infoPanel = document.getElementById("info-panel");
const infoToggle = document.getElementById("info-toggle");
const infoTag = document.getElementById("info-tag");
const infoTitle = document.getElementById("info-title");
const infoSubtitle = document.getElementById("info-subtitle");
const infoCopy = document.getElementById("info-copy");
const infoMorphology = document.getElementById("info-morphology");
const infoProcess = document.getElementById("info-process");
const infoQuality = document.getElementById("info-quality");
const lblPhaseShare = document.getElementById("lbl-phase-share");
const lblPhaseFilterTitle = document.getElementById("lbl-phase-filter-title");
const lblMorph = document.getElementById("lbl-morph");
const lblProc = document.getElementById("lbl-proc");
const lblQual = document.getElementById("lbl-qual");
const phaseBar = document.getElementById("phase-bar");
const phasePills = document.getElementById("phase-pills");
const phaseActiveDesc = document.getElementById("phase-active-desc");

const btnDrift = document.getElementById("btn-drift");
const btnPause = document.getElementById("btn-pause");
const btnReset = document.getElementById("btn-reset");
const btnAnatomy = document.getElementById("btn-anatomy");
const btnMethodology = document.getElementById("btn-methodology");
const btnBrightness = document.getElementById("btn-brightness");
const btnSound = document.getElementById("btn-sound");
const tipDrift = document.getElementById("tip-drift");
const tipPause = document.getElementById("tip-pause");
const tipReset = document.getElementById("tip-reset");
const tipAnatomy = document.getElementById("tip-anatomy");
const tipMethodology = document.getElementById("tip-methodology");
const tipBrightness = document.getElementById("tip-brightness");
const tipSound = document.getElementById("tip-sound");
const brightnessPopover = document.getElementById("brightness-popover");
const lblBrightness = document.getElementById("lbl-brightness");
const brightnessVal = document.getElementById("brightness-val");
const brightnessRange = document.getElementById("brightness-range");
const btnBrightnessReset = document.getElementById("btn-brightness-reset");
const btnExport = document.getElementById("btn-export");
const exportPopover = document.getElementById("export-popover");
const exportSize = document.getElementById("export-size");
const exportMode = document.getElementById("export-mode");
const exportCaptionBox = document.getElementById("export-caption");
const btnExportRun = document.getElementById("btn-export-run");
const exportNote = document.getElementById("export-note");

const anatomyOverlay = document.getElementById("anatomy-overlay");
const anatomyConnectors = document.getElementById("anatomy-connectors");
const anatomyCallouts = document.getElementById("anatomy-callouts");
const calloutDetail = document.getElementById("callout-detail");
const calloutDetailBadge = document.getElementById("callout-detail-badge");
const calloutDetailTitle = document.getElementById("callout-detail-title");
const calloutDetailCopy = document.getElementById("callout-detail-copy");
const calloutDetailLink = document.getElementById("callout-detail-link");
const calloutDetailClose = document.getElementById("callout-detail-close");

const simulatorPanel = document.getElementById("simulator-panel");
const simClose = document.getElementById("sim-close");
const simTitle = document.getElementById("sim-title");
const simSubtitle = document.getElementById("sim-subtitle");
const simPresetsLabel = document.getElementById("sim-presets-label");
const presetGrid = document.getElementById("preset-grid");
const tabBasisClinker = document.getElementById("tab-basis-clinker");
const tabBasisCement = document.getElementById("tab-basis-cement");
const lblSimBasis = document.getElementById("sim-basis-label");
const tabModuli = document.getElementById("tab-moduli");
const tabOxides = document.getElementById("tab-oxides");
const simChemLabel = document.getElementById("sim-chem-label");
const chemInputsModuli = document.getElementById("chem-inputs-moduli");
const chemInputsOxides = document.getElementById("chem-inputs-oxides");
const chemInputsMinors = document.getElementById("chem-inputs-minors");
const simProcessLabel = document.getElementById("sim-process-label");
const processInputs = document.getElementById("process-inputs");
const simHydrationLabel = document.getElementById("sim-hydration-label");
const hydrationInputs = document.getElementById("hydration-inputs");
const simKpiLabel = document.getElementById("sim-kpi-label");
const simKpiDisclaimer = document.getElementById("sim-kpi-disclaimer");
const simKpiGrid = document.getElementById("sim-kpi-grid");
const simAlerts = document.getElementById("sim-alerts");
const btnApplySim = document.getElementById("btn-apply-sim");
const btnSimHide = document.getElementById("btn-sim-hide");

const academyPanel = document.getElementById("academy-panel");
const acadClose = document.getElementById("acad-close");
const acadTitle = document.getElementById("acad-title");
const acadSubtitle = document.getElementById("acad-subtitle");
const acadScoreLabel = document.getElementById("acad-score-label");
const acadScoreVal = document.getElementById("acad-score-val");
const academyTabs = document.getElementById("academy-tabs");
const academyCaseBody = document.getElementById("academy-case-body");

const materialsPanel = document.getElementById("materials-panel");
const matClose = document.getElementById("mat-close");
const matTitle = document.getElementById("mat-title");
const matSubtitle = document.getElementById("mat-subtitle");
const matCatTabs = document.getElementById("mat-cat-tabs");
const matGrid = document.getElementById("mat-grid");
const matDetail = document.getElementById("mat-detail");
const btnApplyMat = document.getElementById("btn-apply-mat");

const methodologyModal = document.getElementById("methodology-modal");
const methClose = document.getElementById("meth-close");
const methTitle = document.getElementById("meth-title");
const methBody = document.getElementById("meth-body");

const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const navSelectedLabel = document.getElementById("nav-selected-label");
const navCellName = document.getElementById("nav-cell-name");
const ghostIndex = document.getElementById("ghost-index");
const interactionHint = document.getElementById("interaction-hint");
const navDots = [...document.querySelectorAll(".nav-dot")];

// Three.js Scene & Dual-Slot Ping-Pong BufferGeometry (8 Attributes Total)
const geometry = new THREE.BufferGeometry();
const attrPosA = new THREE.BufferAttribute(new Float32Array(activeShapeData.position), 3);
const attrMetaA = new THREE.BufferAttribute(new Float32Array(activeShapeData.meta), 4);
const attrFlowA = new THREE.BufferAttribute(new Float32Array(activeShapeData.flow), 3);
const attrNormalA = new THREE.BufferAttribute(new Float32Array(activeShapeData.normal), 3);

const attrPosB = new THREE.BufferAttribute(new Float32Array(activeShapeData.position), 3);
const attrMetaB = new THREE.BufferAttribute(new Float32Array(activeShapeData.meta), 4);
const attrFlowB = new THREE.BufferAttribute(new Float32Array(activeShapeData.flow), 3);
const attrNormalB = new THREE.BufferAttribute(new Float32Array(activeShapeData.normal), 3);

geometry.setAttribute("position", attrPosA);
geometry.setAttribute("aMetaA", attrMetaA);
geometry.setAttribute("aFlowA", attrFlowA);
geometry.setAttribute("aNormalA", attrNormalA);
geometry.setAttribute("aPositionB", attrPosB);
geometry.setAttribute("aMetaB", attrMetaB);
geometry.setAttribute("aFlowB", attrFlowB);
geometry.setAttribute("aNormalB", attrNormalB);
geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 48);

function copyDataToSlot(slot, data) {
  if (slot === "A") {
    attrPosA.array.set(data.position);
    attrMetaA.array.set(data.meta);
    attrFlowA.array.set(data.flow);
    attrNormalA.array.set(data.normal);
    attrPosA.needsUpdate = true;
    attrMetaA.needsUpdate = true;
    attrFlowA.needsUpdate = true;
    attrNormalA.needsUpdate = true;
  } else {
    attrPosB.array.set(data.position);
    attrMetaB.array.set(data.meta);
    attrFlowB.array.set(data.flow);
    attrNormalB.array.set(data.normal);
    attrPosB.needsUpdate = true;
    attrMetaB.needsUpdate = true;
    attrFlowB.needsUpdate = true;
    attrNormalB.needsUpdate = true;
  }
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 800);
const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: "high-performance",
  alpha: false
});
const maxPixelRatio = isMobile ? 1.25 : isTablet ? 1.45 : 1.65;
renderer.setPixelRatio(Math.min(devicePixelRatio, maxPixelRatio));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x01030a, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
sceneHost.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.enableZoom = true;
controls.autoRotate = driftEnabled;
controls.autoRotateSpeed = 0.25;
controls.target.set(0, 0, 0);

const BASE_LAYER = 0;
const BLOOM_LAYER = 1;

const bloomComposer = new EffectComposer(renderer);
bloomComposer.renderToScreen = false;
bloomComposer.setPixelRatio(Math.min(1, renderer.getPixelRatio() * 0.68));
bloomComposer.addPass(new RenderPass(scene, camera));
const unrealBloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 1.18, 0.55, 0.06);
bloomComposer.addPass(unrealBloomPass);

const finalComposer = new EffectComposer(renderer);
finalComposer.setPixelRatio(renderer.getPixelRatio());
finalComposer.addPass(new RenderPass(scene, camera));
const bloomCompositePass = new ShaderPass(
  new THREE.ShaderMaterial({
    uniforms: {
      baseTexture: { value: null },
      bloomTexture: { value: bloomComposer.renderTarget2.texture },
      uBloomGain: { value: 1.05 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D baseTexture;
      uniform sampler2D bloomTexture;
      uniform float uBloomGain;
      varying vec2 vUv;
      void main() {
        vec4 base = texture2D(baseTexture, vUv);
        vec3 bloom = texture2D(bloomTexture, vUv).rgb;
        gl_FragColor = vec4(base.rgb + bloom * uBloomGain, base.a);
      }
    `,
    depthWrite: false,
    depthTest: false
  }),
  "baseTexture"
);
bloomCompositePass.needsSwap = true;
finalComposer.addPass(bloomCompositePass);

const sharedUniforms = {
  uTime: { value: 0 },
  uMorphProgress: { value: 0 },
  uCurrentShape: { value: 0 },
  uTargetShape: { value: 0 },
  uPixelRatio: { value: renderer.getPixelRatio() },
  uInteraction: { value: new THREE.Vector2() },
  uIsolateRegion: { value: -1.0 },
  uExplode: { value: 0.0 },
  uMicroscopeMode: { value: 0.0 },
  uSliceZ: { value: 0.0 },
  uReducingTint: { value: 0.0 },
  // Raw-material specimens are coloured from their legend palette (cur = outgoing, tgt = incoming)
  uPalCur: { value: Array.from({ length: 6 }, () => new THREE.Vector3(1, 1, 1)) },
  uPalTgt: { value: Array.from({ length: 6 }, () => new THREE.Vector3(1, 1, 1)) },
  uPalCurOn: { value: 0.0 },
  uPalTgtOn: { value: 0.0 }
};

function hexToVec(hex, out) {
  const n = parseInt(hex.replace("#", ""), 16);
  return out.set(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}
function setPalette(uniform, material) {
  if (!material) return;
  material.phaseColors.forEach((hex, i) => hexToVec(hex, uniform.value[i]));
}

const baseMaterial = new THREE.ShaderMaterial({
  uniforms: { ...sharedUniforms, uPointScale: { value: 0.92 } },
  vertexShader,
  fragmentShader: baseFragmentShader,
  transparent: true,
  depthWrite: false,
  depthTest: true,
  blending: THREE.NormalBlending
});

const glowMaterial = new THREE.ShaderMaterial({
  uniforms: { ...sharedUniforms, uPointScale: { value: 1.72 } },
  vertexShader,
  fragmentShader: glowFragmentShader,
  transparent: true,
  depthWrite: false,
  depthTest: true,
  blending: THREE.AdditiveBlending
});

const baseParticles = new THREE.Points(geometry, baseMaterial);
const glowParticles = new THREE.Points(geometry, glowMaterial);
baseParticles.frustumCulled = false;
glowParticles.frustumCulled = false;
baseParticles.layers.set(BASE_LAYER);
glowParticles.layers.set(BLOOM_LAYER);

const mineralGroup = new THREE.Group();
mineralGroup.add(baseParticles, glowParticles);
scene.add(mineralGroup);

// Ambient reference dust field
const dustPos = new Float32Array((isMobile ? 350 : 750) * 3);
for (let i = 0; i < dustPos.length; i += 3) {
  const th = Math.random() * Math.PI * 2;
  const ph = Math.acos(2 * Math.random() - 1);
  const rad = 52 + Math.pow(Math.random(), 0.72) * 98;
  dustPos[i] = rad * Math.sin(ph) * Math.cos(th);
  dustPos[i + 1] = rad * Math.cos(ph);
  dustPos[i + 2] = rad * Math.sin(ph) * Math.sin(th);
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
const field = new THREE.Points(
  dustGeo,
  new THREE.PointsMaterial({ color: 0x8fc9ff, size: 0.09, transparent: true, opacity: 0.22, depthWrite: false })
);
field.layers.set(BASE_LAYER);
scene.add(field);

// Pointer spring parallax
const pointerTarget = new THREE.Vector2();
const pointerCurrent = new THREE.Vector2();
const pointerVelocity = new THREE.Vector2();
const pointerSpring = new THREE.Vector2();
let lastPointerMoveTime = performance.now();

window.addEventListener("pointermove", event => {
  if (anatomyActive || microscopeTarget > 0.5) return;
  pointerTarget.x = (event.clientX / innerWidth - 0.5) * 2;
  pointerTarget.y = (event.clientY / innerHeight - 0.5) * 2;
  lastPointerMoveTime = performance.now();
}, { passive: true });
window.addEventListener("pointerleave", () => pointerTarget.set(0, 0));

// UI Updates & Bilingual Rendering
let panelExpanded = false;
function setPanelExpanded(expanded) {
  panelExpanded = expanded;
  infoPanel.classList.toggle("expanded", expanded);
  infoToggle.setAttribute("aria-expanded", String(expanded));
  infoToggle.querySelector("span").textContent = expanded ? "×" : "i";
}
infoToggle.addEventListener("click", () => setPanelExpanded(!panelExpanded));
setPanelExpanded(false);

function isHydrationStyle(styleId) {
  return styleId >= 3;
}

function getPhaseShares(styleId, evalRes) {
  if (isHydrationStyle(styleId)) {
    const scm = evalRes.process?.scmPercent ?? 0;
    const stage = evalRes.process?.hydrationStage ?? 0.65;
    if (styleId === 4) {
      return [16, 36, 14, 7, Math.max(15, Math.round(scm * 0.55)), 12];
    }
    const core = Math.round(32 - stage * 16);
    const csh = Math.round(18 + stage * 24);
    return [core, csh, 18, 15, 8, Math.max(8, 100 - core - csh - 41)];
  }
  const ph = evalRes.phases;
  const items = [ph.c3s, ph.c2s, ph.c3a, ph.c4af, ph.freeCaO * 1.6 + 1.2, evalRes.petrography.porosityPct * 0.35];
  const sum = items.reduce((a, b) => a + b, 0) || 1;
  return items.map(v => (v / sum) * 100);
}

function getRawMaterialShares(shapeData) {
  const counts = [0, 0, 0, 0, 0, 0];
  const meta = shapeData.meta;
  const total = Math.max(1, meta.length / 4);
  for (let i = 0; i < meta.length; i += 4) {
    const r = Math.min(5, Math.max(0, Math.round(meta[i])));
    counts[r]++;
  }
  return counts.map(c => (c / total) * 100);
}

function getActivePhaseList() {
  const t = I18N[currentLang];
  if (activeRawMaterial) {
    const ml = activeRawMaterial[currentLang];
    return {
      phases: ml.phases.map((name, idx) => ({
        id: idx,
        code: name,
        name,
        color: activeRawMaterial.phaseColors[idx],
        desc: `${ml.name} · ${ml.tag}`
      })),
      shares: getRawMaterialShares(activeShapeData)
    };
  }
  const groupKey = activeStyleId === 4 ? "scm" : isHydrationStyle(activeStyleId) ? "hydration" : "clinker";
  return { phases: t.PHASE_GROUPS[groupKey], shares: getPhaseShares(activeStyleId, activeEvalResult) };
}

function renderPhaseControls() {
  const t = I18N[currentLang];
  const { phases, shares } = getActivePhaseList();

  phaseBar.replaceChildren();
  phases.forEach((ph, idx) => {
    const seg = document.createElement("div");
    seg.className = "phase-bar-seg";
    seg.style.width = `${shares[idx].toFixed(1)}%`;
    seg.style.background = ph.color;
    seg.title = `${ph.name}: ${shares[idx].toFixed(1)}%`;
    phaseBar.appendChild(seg);
  });

  phasePills.replaceChildren();
  const allBtn = document.createElement("button");
  allBtn.className = `phase-pill ${isolatedRegion === -1 ? "active" : ""}`;
  allBtn.textContent = t.info.allPhases;
  allBtn.addEventListener("click", () => {
    playMicroClick();
    setIsolatedRegion(-1);
  });
  phasePills.appendChild(allBtn);

  phases.forEach((ph, idx) => {
    const btn = document.createElement("button");
    btn.className = `phase-pill ${isolatedRegion === ph.id ? "active" : ""}`;
    const pctText = !activeRawMaterial && !isHydrationStyle(activeStyleId) && idx < 4
      ? ` ${activeEvalResult.phases[["c3s", "c2s", "c3a", "c4af"][idx]].toFixed(0)}%`
      : "";
    btn.innerHTML = `<span class="phase-dot" style="background:${ph.color}"></span>${ph.code}${pctText}`;
    btn.addEventListener("click", () => {
      playMicroClick();
      setIsolatedRegion(isolatedRegion === ph.id ? -1 : ph.id);
    });
    phasePills.appendChild(btn);
  });

  if (isolatedRegion >= 0) {
    const activePhase = phases.find(p => p.id === isolatedRegion);
    phaseActiveDesc.textContent = activePhase ? `${activePhase.name} — ${activePhase.desc}` : "";
  } else {
    phaseActiveDesc.textContent = "";
  }
  renderOnoLegend();
}

function setIsolatedRegion(regionId) {
  isolatedRegion = regionId;
  sharedUniforms.uIsolateRegion.value = regionId;
  renderDirty = true;
  renderPhaseControls();
}

function updateInfoPanel() {
  const t = I18N[currentLang];
  const baseSpec = t.SPECIMENS[activeStyleId] || t.SPECIMENS[0];

  if (activeRawMaterial) {
    const ml = activeRawMaterial[currentLang];
    const rawIdx = Math.max(0, RAW_MATERIALS.indexOf(activeRawMaterial));
    const idxStr = String(rawIdx + 1).padStart(2, "0");
    infoTag.textContent = `${t.materials.activeBadge} · ${ml.tag}`;
    infoTitle.textContent = ml.name;
    infoSubtitle.textContent = `${ml.formula} · ${ml.particleSize}`;
    infoCopy.textContent = ml.summary;
    infoMorphology.textContent = ml.morphology;
    infoProcess.textContent = ml.opticsSem;
    infoQuality.textContent = ml.cementRole;
    navSelectedLabel.textContent = currentLang === "tr"
      ? `HAMMADDE · ${idxStr} / ${RAW_MATERIALS.length}`
      : `RAW MATERIAL · ${idxStr} / ${RAW_MATERIALS.length}`;
    navCellName.textContent = ml.name;
    ghostIndex.textContent = `M${idxStr}`;
    document.documentElement.style.setProperty("--accent", activeRawMaterial.accent);
    document.documentElement.style.setProperty("--accent-soft", activeRawMaterial.accentSoft);
  } else if (isCustomSpecimen) {
    const isTr = currentLang === "tr";
    const ph = activeEvalResult.phases;
    const pet = activeEvalResult.petrography;
    const kindTag = isHydrationStyle(activeStyleId)
      ? (isTr ? "HİDRATASYON / SKM" : "HYD/SCM")
      : (isTr ? "KLİNKER" : "CLINKER");
    const caseDef = customCaseIdx !== null ? t.ACADEMY_CASES[customCaseIdx] : null;
    const caseStr = caseDef ? String(customCaseIdx + 1).padStart(2, "0") : "";
    infoTag.textContent = caseDef
      ? `${isTr ? "VAKA" : "CASE"} ${caseStr} • ${kindTag}`
      : `${t.status.customSpecimen} • ${kindTag}`;
    infoTitle.textContent = caseDef ? caseDef.title : t.status.customSpecimen;
    infoSubtitle.textContent = `LSF ${activeEvalResult.moduli.lsf.toFixed(1)} · SM ${activeEvalResult.moduli.sm.toFixed(2)} · AM ${activeEvalResult.moduli.am.toFixed(2)} · ${Math.round(activeEvalResult.process.burningTemp)} °C`;
    infoCopy.textContent = `C₃S ${ph.c3s.toFixed(1)}% · C₂S ${ph.c2s.toFixed(1)}% · C₃A ${ph.c3a.toFixed(1)}% · C₄AF ${ph.c4af.toFixed(1)}% · f-CaO ${ph.freeCaO.toFixed(2)}%.`;
    infoMorphology.textContent = isTr
      ? `Alit ~${Math.round(pet.aliteSizeUm)} µm · Δn ${pet.aliteBirefringence.toFixed(3)} · Porozite ~%${pet.porosityPct.toFixed(1)}`
      : `Alite ~${Math.round(pet.aliteSizeUm)} µm · Δn ${pet.aliteBirefringence.toFixed(3)} · Porosity ~${pet.porosityPct.toFixed(1)}%`;
    infoProcess.textContent = isTr
      ? `1450 °C Sıvı Faz: ~%${ph.liquid1450.toFixed(1)} · Mineral Katkı: %${activeEvalResult.process.scmPercent}`
      : `Liquid 1450 °C: ~${ph.liquid1450.toFixed(1)}% · SCM: ${activeEvalResult.process.scmPercent}%`;
    infoQuality.textContent = isTr
      ? `2g: ~${activeEvalResult.kpis.strength2dMPa.toFixed(1)} MPa · 28g: ~${activeEvalResult.kpis.strength28dMPa.toFixed(1)} MPa · ~${activeEvalResult.kpis.grindEnergyKwhT.toFixed(1)} kWh/t`
      : `2d: ~${activeEvalResult.kpis.strength2dMPa.toFixed(1)} MPa · 28d: ~${activeEvalResult.kpis.strength28dMPa.toFixed(1)} MPa · ~${activeEvalResult.kpis.grindEnergyKwhT.toFixed(1)} kWh/t`;
    navSelectedLabel.textContent = caseDef
      ? `${isTr ? "VAKA" : "CASE"} · ${caseStr} / ${t.ACADEMY_CASES.length}`
      : (isTr ? "SİMÜLATÖR ÇIKTISI" : "SIMULATOR OUTPUT");
    navCellName.textContent = caseDef ? caseDef.title : t.status.customSpecimen;
    ghostIndex.textContent = caseDef ? `V${caseStr}` : "SIM";
    document.documentElement.style.setProperty("--accent", baseSpec.accent);
    document.documentElement.style.setProperty("--accent-soft", baseSpec.accentSoft);
  } else {
    const spec = t.SPECIMENS[currentSpecimenIndex];
    const specStr = String(currentSpecimenIndex + 1).padStart(2, "0");
    const totalStr = String(t.SPECIMENS.length).padStart(2, "0");
    infoTag.textContent = spec.tag;
    infoTitle.textContent = spec.title;
    infoSubtitle.textContent = spec.subtitle;
    infoCopy.textContent = spec.copy;
    infoMorphology.textContent = spec.morphology;
    infoProcess.textContent = spec.process;
    infoQuality.textContent = spec.quality;
    navSelectedLabel.textContent = `${t.controls.selectedLabel} · ${specStr} / ${totalStr}`;
    navCellName.textContent = spec.title;
    ghostIndex.textContent = specStr;
    document.documentElement.style.setProperty("--accent", baseSpec.accent);
    document.documentElement.style.setProperty("--accent-soft", baseSpec.accentSoft);
  }

  navDots.forEach((dot, i) => {
    const active = !isCustomSpecimen && !activeRawMaterial && i === currentSpecimenIndex;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });

  renderPhaseControls();
}

function renderOnoLegend() {
  const t = I18N[currentLang];
  lblOnoSlice.textContent = t.ono.sliceLabel;
  lblOnoScale.textContent = t.ono.scaleText;
  onoLegend.replaceChildren();
  let items = t.ono.legendItems;
  if (activeRawMaterial) {
    const ml = activeRawMaterial[currentLang];
    items = ml.phases.map((name, i) => ({ name, color: activeRawMaterial.phaseColors[i], note: "" }));
  } else if (isHydrationStyle(activeStyleId)) {
    items = t.ono.legendItemsHydrated;
  }
  items.forEach(item => {
    const el = document.createElement("div");
    el.className = "ono-legend-item";
    el.innerHTML = `<span class="ono-swatch" style="background:${item.color}"></span><div><strong>${item.name}</strong>${item.note ? ` · ${item.note}` : ""}</div>`;
    onoLegend.appendChild(el);
  });
}

function renderMethodologyModal() {
  const m = I18N[currentLang].METHODOLOGY;
  methTitle.textContent = m.title;
  methBody.innerHTML = `
    <p>${m.disclaimer}</p>
    <div>
      <h4>${currentLang === "tr" ? "Temel Denklemler" : "Core Equations"}</h4>
      <ul>${m.equations.map(eq => `<li><code>${eq}</code></li>`).join("")}</ul>
    </div>
    <div>
      <h4>${currentLang === "tr" ? "Temel Literatür & Standartlar" : "Key Literature & Standards"}</h4>
      <ul>${m.references.map(ref => `<li><a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.text}</a></li>`).join("")}</ul>
    </div>
    <div class="modal-credit">${m.credit}</div>
  `;
}

// Simulator Controls & State Binding
const SLIDER_CONFIGS = {
  moduli: [
    { key: "lsf", min: 82, max: 106, step: 0.2, dec: 1 },
    { key: "sm", min: 1.7, max: 3.8, step: 0.05, dec: 2 },
    { key: "am", min: 0.6, max: 3.2, step: 0.05, dec: 2 }
  ],
  oxides: [
    { key: "cao", min: 55, max: 70, step: 0.1, dec: 1 },
    { key: "sio2", min: 16, max: 26, step: 0.1, dec: 1 },
    { key: "al2o3", min: 2.5, max: 8.5, step: 0.1, dec: 1 },
    { key: "fe2o3", min: 0.5, max: 6.5, step: 0.1, dec: 1 }
  ],
  minors: [
    { key: "freeCaO", min: 0.2, max: 5.5, step: 0.1, dec: 1 },
    { key: "mgo", min: 0.5, max: 5.5, step: 0.1, dec: 1 },
    { key: "so3", min: 0.2, max: 2.2, step: 0.05, dec: 2 },
    { key: "na2oeq", min: 0.1, max: 1.6, step: 0.05, dec: 2 }
  ],
  process: [
    { key: "heatingRate", min: 0, max: 1, step: 0.05, dec: 2, pct: true },
    { key: "burningTemp", min: 1380, max: 1520, step: 5, dec: 0, unit: "°C" },
    { key: "coolingRate", min: 0, max: 1, step: 0.05, dec: 2, pct: true },
    { key: "reducingLevel", min: 0, max: 1, step: 0.05, dec: 2, pct: true },
    { key: "rawMealCoarseness", min: 0, max: 1, step: 0.05, dec: 2, pct: true }
  ],
  hydration: [
    { key: "hydrationStage", min: 0, max: 1, step: 0.05, dec: 2, isHydStage: true },
    { key: "scmPercent", min: 0, max: 50, step: 2, dec: 0, unit: "%" }
  ]
};

function formatSliderVal(cfg, val) {
  const t = I18N[currentLang];
  if (cfg.isHydStage) {
    const idx = Math.min(4, Math.floor(val * 4.99));
    return t.simulator.hydStageText[idx];
  }
  if (cfg.pct) return `${Math.round(val * 100)}%`;
  return `${Number(val).toFixed(cfg.dec)}${cfg.unit ? " " + cfg.unit : ""}`;
}

const sliderElements = new Map();

function buildSliderGroup(container, configs) {
  const t = I18N[currentLang];
  container.replaceChildren();
  configs.forEach(cfg => {
    const row = document.createElement("div");
    row.className = "control-row";
    const val = simState[cfg.key] ?? 0;

    const top = document.createElement("div");
    top.className = "control-row-top";
    const lbl = document.createElement("span");
    lbl.textContent = t.simulator.fields[cfg.key];
    const strong = document.createElement("strong");
    strong.textContent = formatSliderVal(cfg, val);
    top.append(lbl, strong);

    const input = document.createElement("input");
    input.type = "range";
    input.min = String(cfg.min);
    input.max = String(cfg.max);
    input.step = String(cfg.step);
    input.value = String(val);

    input.addEventListener("input", () => {
      const nextVal = Number(input.value);
      simState[cfg.key] = nextVal;
      strong.textContent = formatSliderVal(cfg, nextVal);
      if (cfg.key === "reducingLevel") {
        sharedUniforms.uReducingTint.value = nextVal;
        renderDirty = true;
      }
      setSimDirty(true);
      refreshSimulatorReadout();
    });

    row.append(top, input);
    container.appendChild(row);
    sliderElements.set(cfg.key, { cfg, lbl, strong, input });
  });
}

let sulfateSelectEl = null;

function buildSimulatorControls() {
  const t = I18N[currentLang];

  presetGrid.replaceChildren();
  Object.keys(FACTORY_PRESETS).forEach(key => {
    const btn = document.createElement("button");
    btn.className = "preset-btn";
    btn.dataset.preset = key;
    btn.textContent = t.simulator.presets[key];
    btn.addEventListener("click", () => {
      applyPresetToSimulator(key);
      scheduleSimMorph(120);
    });
    presetGrid.appendChild(btn);
  });

  // Ensure oxide fields exist in simState before rendering
  const solved = solveOxidesFromModuli(simState);
  simState.cao = simState.cao ?? Number(solved.cao.toFixed(1));
  simState.sio2 = simState.sio2 ?? Number(solved.sio2.toFixed(1));
  simState.al2o3 = simState.al2o3 ?? Number(solved.al2o3.toFixed(1));
  simState.fe2o3 = simState.fe2o3 ?? Number(solved.fe2o3.toFixed(1));

  buildSliderGroup(chemInputsModuli, SLIDER_CONFIGS.moduli);
  buildSliderGroup(chemInputsOxides, SLIDER_CONFIGS.oxides);
  buildSliderGroup(chemInputsMinors, SLIDER_CONFIGS.minors);
  buildSliderGroup(processInputs, SLIDER_CONFIGS.process);
  buildSliderGroup(hydrationInputs, SLIDER_CONFIGS.hydration);

  // Add Sulfate balance dropdown under hydrationInputs
  const selRow = document.createElement("div");
  selRow.className = "control-row";
  const top = document.createElement("div");
  top.className = "control-row-top";
  const lbl = document.createElement("span");
  lbl.textContent = t.simulator.fields.sulfateBalance;
  top.appendChild(lbl);
  const select = document.createElement("select");
  ["optimal", "undersulfated", "dehydrated_hemihydrate"].forEach(optKey => {
    const opt = document.createElement("option");
    opt.value = optKey;
    opt.textContent = t.simulator.sulfateOptions[optKey];
    select.appendChild(opt);
  });
  select.value = simState.sulfateBalance || "optimal";
  select.addEventListener("change", () => {
    simState.sulfateBalance = select.value;
    setSimDirty(true);
    refreshSimulatorReadout();
  });
  sulfateSelectEl = select;
  selRow.append(top, select);
  hydrationInputs.appendChild(selRow);

  refreshSimulatorReadout();
}

function syncAllSliderDOM() {
  for (const [key, item] of sliderElements.entries()) {
    const val = simState[key] ?? 0;
    item.input.value = String(val);
    item.strong.textContent = formatSliderVal(item.cfg, val);
  }
  if (sulfateSelectEl) sulfateSelectEl.value = simState.sulfateBalance || "optimal";
  sharedUniforms.uReducingTint.value = simState.reducingLevel ?? 0;
}

function setChemTab(mode) {
  const prevMode = simState.mode || "moduli";
  if (mode === "oxides" && prevMode !== "oxides") {
    const solved = solveOxidesFromModuli(simState);
    simState.cao = Number(solved.cao.toFixed(1));
    simState.sio2 = Number(solved.sio2.toFixed(1));
    simState.al2o3 = Number(solved.al2o3.toFixed(1));
    simState.fe2o3 = Number(solved.fe2o3.toFixed(1));
  } else if (mode === "moduli" && prevMode !== "moduli") {
    const mod = computeModuliFromOxides(simState);
    simState.lsf = Number(mod.lsf.toFixed(1));
    simState.sm = Number(mod.sm.toFixed(2));
    simState.am = Number(mod.am.toFixed(2));
  }
  simState.mode = mode;
  tabModuli.classList.toggle("active", mode === "moduli");
  tabOxides.classList.toggle("active", mode === "oxides");
  chemInputsModuli.classList.toggle("hidden", mode !== "moduli");
  chemInputsOxides.classList.toggle("hidden", mode !== "oxides");
  syncAllSliderDOM();
  refreshSimulatorReadout();
}

function syncBasisTabs() {
  const cement = simState.basis === "cement";
  tabBasisClinker.classList.toggle("active", !cement);
  tabBasisCement.classList.toggle("active", cement);
  tabBasisClinker.setAttribute("aria-selected", String(!cement));
  tabBasisCement.setAttribute("aria-selected", String(cement));
}
function setBasis(basis) {
  simState.basis = basis;
  syncBasisTabs();
  setSimDirty(true);
  refreshSimulatorReadout();
}
tabBasisClinker.addEventListener("click", () => setBasis("clinker"));
tabBasisCement.addEventListener("click", () => setBasis("cement"));

tabModuli.addEventListener("click", () => setChemTab("moduli"));
tabOxides.addEventListener("click", () => setChemTab("oxides"));

function applyPresetToSimulator(presetKey, override = {}) {
  const preset = FACTORY_PRESETS[presetKey];
  if (!preset) return;
  simState = { ...preset, ...override };
  const solved = solveOxidesFromModuli(simState);
  simState.cao = Number(solved.cao.toFixed(1));
  simState.sio2 = Number(solved.sio2.toFixed(1));
  simState.al2o3 = Number(solved.al2o3.toFixed(1));
  simState.fe2o3 = Number(solved.fe2o3.toFixed(1));
  setChemTab("moduli");
  syncBasisTabs();
  document.querySelectorAll(".preset-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.preset === presetKey);
  });
  setSimDirty(false);
  syncAllSliderDOM();
  refreshSimulatorReadout();
}

function interpolateAlert(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? params[k] : ""));
}

function refreshSimulatorReadout() {
  const t = I18N[currentLang];
  const res = evaluateClinkerAndCement(simState);
  const ph = res.phases;
  const kpi = res.kpis;
  const pet = res.petrography;

  // Yarı-ampirik model çıktısı: tek sayı yerine yaklaşık bir bant gösterilir.
  const band = (v, abs, dec = 0, unit = "") =>
    `≈ ${Math.max(0, v - abs).toFixed(dec)}–${(v + abs).toFixed(dec)}${unit}`;
  const cards = [
    { label: t.simulator.kpis.c3s, val: `${ph.c3s.toFixed(1)}%`, cls: ph.c3s >= 52 ? "ok" : "warn" },
    { label: t.simulator.kpis.c2s, val: `${ph.c2s.toFixed(1)}%`, cls: "" },
    { label: t.simulator.kpis.c3a, val: `${ph.c3a.toFixed(1)}%`, cls: ph.c3a > 10.5 ? "warn" : "" },
    { label: t.simulator.kpis.c4af, val: `${ph.c4af.toFixed(1)}%`, cls: "" },
    {
      label: t.simulator.kpis.liquid,
      val: `~${ph.liquid1450.toFixed(1)}%`,
      cls: ph.liquid1450 < 20.5 || ph.liquid1450 > 28.5 ? "warn" : "ok"
    },
    { label: t.simulator.kpis.aliteUm, val: `~${Math.round(pet.aliteSizeUm)} µm`, cls: pet.aliteSizeUm > 42 ? "warn" : "ok" },
    { label: t.simulator.kpis.str2d, val: band(kpi.strength2dMPa, 2, 0, " MPa"), cls: kpi.strength2dMPa < 21 ? "warn" : "ok" },
    { label: t.simulator.kpis.str28d, val: band(kpi.strength28dMPa, 3, 0, " MPa"), cls: kpi.strength28dMPa < 45 ? "warn" : "ok" },
    { label: t.simulator.kpis.grind, val: band(kpi.grindEnergyKwhT, 2, 0, " kWh/t"), cls: kpi.grindEnergyKwhT > 39 ? "warn" : "ok" },
    {
      label: t.simulator.kpis.soundness,
      val: band(kpi.soundnessLeChatelierMm, Math.max(1, kpi.soundnessLeChatelierMm * 0.15), 0, " mm"),
      cls: kpi.soundnessLeChatelierMm > 8 ? "danger" : kpi.soundnessLeChatelierMm > 3.5 ? "warn" : "ok"
    },
    {
      label: t.simulator.kpis.setting,
      val: t.simulator.settingLabels[kpi.settingDiagnosis],
      cls: kpi.settingDiagnosis === "normal" ? "ok" : "danger"
    },
    { label: t.simulator.kpis.co2, val: band(Math.round(kpi.co2KgPerTon / 10) * 10, 20, 0, " kg/t"), cls: kpi.co2KgPerTon < 620 ? "ok" : "" }
  ];

  simKpiGrid.replaceChildren();
  cards.forEach(c => {
    const div = document.createElement("div");
    div.className = `kpi-card ${c.cls}`;
    div.innerHTML = `<span>${c.label}</span><strong>${c.val}</strong>`;
    simKpiGrid.appendChild(div);
  });
  const note = document.createElement("p");
  note.className = "kpi-note";
  note.textContent = t.simulator.kpiNote;
  simKpiGrid.appendChild(note);

  simAlerts.replaceChildren();
  res.alerts.forEach(al => {
    const div = document.createElement("div");
    div.className = `alert-item ${al.severity}`;
    const tpl = t.simulator.alerts[al.code] || al.code;
    div.textContent = interpolateAlert(tpl, al.params);
    simAlerts.appendChild(div);
  });
}

// Simülatör durumundan numune üretir; aynı durum için sonuç önbellekten gelir.
const customSpecimenCache = new Map();
function buildCustomSpecimen(state) {
  const key = JSON.stringify(state);
  // Her durum kendi tane dizilimini alır (aynı durum her zaman aynı görüntüyü verir)
  let h = 2166136261;
  for (let c = 0; c < key.length; c++) h = Math.imul(h ^ key.charCodeAt(c), 16777619);
  const seedMix = (h >>> 0) & 0xffffff;
  const hit = customSpecimenCache.get(key);
  if (hit) return hit;

  const res = evaluateClinkerAndCement(state);
  const geoParams = toGeoParams(res);
  let styleId = 0;
  let data;
  if (state.scmPercent >= 12) {
    styleId = 4;
    data = buildScmSpecimen(PARTICLE_COUNT, 0xca005c01 ^ seedMix, geoParams);
  } else if (state.hydrationStage >= 0.08) {
    styleId = 3;
    data = buildHydrationSpecimen(PARTICLE_COUNT, 0xca004401 ^ seedMix, geoParams);
  } else {
    styleId = res.petrography.aliteSizeUm > 42 ? 1 : res.petrography.beliteClusterIndex > 0.48 ? 2 : 0;
    data = buildClinkerSpecimen(PARTICLE_COUNT, 0xca001101 ^ seedMix, geoParams);
  }
  const entry = { data, styleId, res };
  customSpecimenCache.set(key, entry);
  if (customSpecimenCache.size > 8) customSpecimenCache.delete(customSpecimenCache.keys().next().value);
  return entry;
}

let simMorphTimer = 0;

function setSimDirty(flag) {
  btnApplySim.classList.toggle("has-changes", Boolean(flag));
}

function applySimulatorTo3D() {
  clearTimeout(simMorphTimer);
  simMorphTimer = 0;
  setSimDirty(false);
  const { data, styleId, res } = buildCustomSpecimen(simState);
  morphToShapeData(data, styleId, styleId, res, true);
}

function scheduleSimMorph(delayMs = 120) {
  clearTimeout(simMorphTimer);
  simMorphTimer = setTimeout(applySimulatorTo3D, delayMs);
}

btnApplySim.addEventListener("click", applySimulatorTo3D);
btnSimHide.addEventListener("click", () => setDrawer("none"));

// Case Academy Logic
function renderAcademy() {
  const t = I18N[currentLang];
  acadTitle.textContent = t.academy.title;
  acadSubtitle.textContent = t.academy.subtitle;
  acadScoreLabel.textContent = t.academy.scoreLabel;
  acadScoreVal.textContent = `${solvedCases.size} / ${t.ACADEMY_CASES.length}`;

  academyTabs.replaceChildren();
  t.ACADEMY_CASES.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.className = `acad-tab ${idx === activeCaseIndex ? "active" : ""} ${solvedCases.has(c.id) ? "solved" : ""}`;
    btn.textContent = String(idx + 1).padStart(2, "0");
    btn.addEventListener("click", () => selectAcademyCase(idx));
    academyTabs.appendChild(btn);
  });

  const activeCase = t.ACADEMY_CASES[activeCaseIndex];
  const prevChoice = caseAttempted.get(activeCase.id);

  academyCaseBody.innerHTML = `
    <h3 class="case-title">${activeCase.title}</h3>
    <div class="case-telemetry"><strong>${t.academy.telemetryTitle}:</strong><br/>${activeCase.telemetry}</div>
    <p class="case-prompt">${activeCase.prompt}</p>
    <div class="case-hint">${t.academy.inspectHint}</div>
    <div class="case-options" id="acad-opts"></div>
    <div id="acad-feedback-slot"></div>
  `;

  const optsHost = academyCaseBody.querySelector("#acad-opts");
  const fbSlot = academyCaseBody.querySelector("#acad-feedback-slot");

  activeCase.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.className = "case-opt";
    if (prevChoice === optIdx) {
      btn.classList.add(opt.correct ? "correct" : "wrong");
    }
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      caseAttempted.set(activeCase.id, optIdx);
      if (opt.correct) {
        solvedCases.add(activeCase.id);
        playCaseCorrect();
      } else {
        playMicroClick();
      }
      renderAcademy();
    });
    optsHost.appendChild(btn);
  });

  if (prevChoice !== undefined) {
    const chosenOpt = activeCase.options[prevChoice];
    const fb = document.createElement("div");
    fb.className = `case-feedback ${chosenOpt.correct ? "correct" : "wrong"}`;
    fb.innerHTML = `<strong>${chosenOpt.correct ? t.academy.correctBadge : t.academy.wrongBadge}:</strong> ${chosenOpt.feedback}`;
    fbSlot.appendChild(fb);

    if (chosenOpt.correct && activeCaseIndex < t.ACADEMY_CASES.length - 1) {
      const nextBtn = document.createElement("button");
      nextBtn.className = "primary-action";
      nextBtn.style.marginTop = "8px";
      nextBtn.textContent = t.academy.nextCase;
      nextBtn.addEventListener("click", () => selectAcademyCase(activeCaseIndex + 1));
      fbSlot.appendChild(nextBtn);
    }
  }
}

// Görüntüsü hidratasyon ürünlerinde (etrenjit, alçı taşı) aranan vakalar için gereken hidratasyon evresi.
// Preset'ler klinker durumunu tanımlar; bu vakalarda soru, taze çimento hamurunun mikroyapısıyla ilgilidir.
const CASE_VISUAL_OVERRIDES = {
  case3: { hydrationStage: 0.25 }, // alkali/sülfat dengesizliği: kısa etrenjit, erken bağlanma
  case5: { hydrationStage: 0.6 },  // SR3: düşük C3A → seyrek etrenjit ağı
  case7: { hydrationStage: 0.3 }   // yalancı priz: ikincil alçı taşı kristalleri
};

function showCaseVisual(idx) {
  if (transitioning) {
    queuedMorph = () => {
      if (activeCaseIndex === idx && academyPanel.classList.contains("open")) showCaseVisual(idx);
    };
    return;
  }
  const { data, styleId, res } = buildCustomSpecimen(simState);
  morphToShapeData(data, styleId, styleId, res, true, idx);
  prewarmCase(idx + 1);
}

// Bir sonraki vakanın numunesini boşta üret: tıklama anında ~85 ms'lik üretim gecikmesi olmaz
let prewarmHandle = 0;
function prewarmCase(idx) {
  const cases = I18N[currentLang].ACADEMY_CASES;
  if (idx < 0 || idx >= cases.length) return;
  const c = cases[idx];
  const preset = FACTORY_PRESETS[c.presetKey];
  if (!preset) return;
  const state = { ...preset, ...(CASE_VISUAL_OVERRIDES[c.id] || {}) };
  // simState, applyPresetToSimulator ile aynı çözümlenmiş alanları taşır; anahtarın eşleşmesi için aynı yolu kullan
  const solved = solveOxidesFromModuli(state);
  state.cao = Number(solved.cao.toFixed(1));
  state.sio2 = Number(solved.sio2.toFixed(1));
  state.al2o3 = Number(solved.al2o3.toFixed(1));
  state.fe2o3 = Number(solved.fe2o3.toFixed(1));
  const idle = window.requestIdleCallback || (cb => setTimeout(cb, 300));
  if (prewarmHandle) clearTimeout(prewarmHandle);
  prewarmHandle = setTimeout(() => idle(() => buildCustomSpecimen(state)), 600);
}

function selectAcademyCase(idx) {
  activeCaseIndex = idx;
  const activeCase = I18N[currentLang].ACADEMY_CASES[idx];
  applyPresetToSimulator(activeCase.presetKey, CASE_VISUAL_OVERRIDES[activeCase.id] || {});
  showCaseVisual(idx);
  renderAcademy();
}

// Raw Materials & SCMs Library Drawer (16 Materials + 3D Morphing)
function renderMaterialsDrawer() {
  const t = I18N[currentLang];
  const mlUi = t.materials;
  matTitle.textContent = mlUi.title;
  matSubtitle.textContent = mlUi.subtitle;
  btnApplyMat.textContent = mlUi.morphBtn;

  const cats = RAW_MATERIAL_CATEGORIES[currentLang];
  matCatTabs.replaceChildren();
  cats.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `mat-cat-btn ${selectedMaterialCat === cat.id ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(selectedMaterialCat === cat.id));
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      selectedMaterialCat = cat.id;
      const visible = selectedMaterialCat === "all"
        ? RAW_MATERIALS
        : RAW_MATERIALS.filter(m => m.category === selectedMaterialCat);
      if (!visible.some(m => m.id === selectedMaterialId) && visible.length) {
        selectedMaterialId = visible[0].id;
      }
      renderMaterialsDrawer();
    });
    matCatTabs.appendChild(btn);
  });

  const filtered = selectedMaterialCat === "all"
    ? RAW_MATERIALS
    : RAW_MATERIALS.filter(m => m.category === selectedMaterialCat);

  matGrid.replaceChildren();
  filtered.forEach(m => {
    const btn = document.createElement("button");
    btn.className = `mat-card-btn ${m.id === selectedMaterialId ? "active" : ""}`;
    btn.innerHTML = `<span class="mat-swatch" style="background:${m.accent}"></span><span>${m[currentLang].name}</span>`;
    btn.addEventListener("click", () => {
      selectedMaterialId = m.id;
      renderMaterialsDrawer();
      scheduleRawMaterialMorph(m.id);
    });
    matGrid.appendChild(btn);
  });

  const sel = RAW_MATERIALS.find(m => m.id === selectedMaterialId) || RAW_MATERIALS[0];
  const d = sel[currentLang];
  matDetail.innerHTML = `
    <div class="mat-detail-head">
      <div class="mat-detail-tag">${d.tag}</div>
      <h3>${d.name}</h3>
      <div class="mat-detail-formula">${d.formula}</div>
    </div>
    <p class="mat-detail-summary">${d.summary}</p>
    <div class="mat-spec-list">
      <div class="mat-spec-row"><span>${mlUi.morphologyLabel}</span><strong>${d.morphology}</strong></div>
      <div class="mat-spec-row"><span>${mlUi.opticsLabel}</span><strong>${d.opticsSem}</strong></div>
      <div class="mat-spec-row"><span>${mlUi.sizeLabel}</span><strong>${d.particleSize}</strong></div>
      <div class="mat-spec-row"><span>${mlUi.roleLabel}</span><strong>${d.cementRole}</strong></div>
    </div>
    <div class="mat-risk-box"><strong>${mlUi.riskLabel}:</strong> ${d.riskAlert}</div>
    <div class="mat-ref-list">
      <span style="font-size:8px;font-weight:750;letter-spacing:1.3px;text-transform:uppercase;color:var(--faint)">${mlUi.refsLabel}</span>
      ${d.references.map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer">↗ ${r.label}</a>`).join("")}
    </div>
  `;
}

let rawMaterialMorphTimer = 0;

function scheduleRawMaterialMorph(materialId) {
  clearTimeout(rawMaterialMorphTimer);
  rawMaterialMorphTimer = setTimeout(() => {
    rawMaterialMorphTimer = 0;
    applyRawMaterial(materialId);
  }, 120);
}

function applyRawMaterial(materialId) {
  clearTimeout(rawMaterialMorphTimer);
  rawMaterialMorphTimer = 0;
  if (
    (!transitioning && activeRawMaterial?.id === materialId) ||
    (transitioning && pendingRawMaterial?.id === materialId && !queuedMorph)
  ) {
    return;
  }
  const mat = RAW_MATERIALS.find(m => m.id === materialId);
  if (!mat) return;
  let shapeData = rawMaterialCache.get(materialId);
  if (!shapeData) {
    const idx = RAW_MATERIALS.indexOf(mat);
    shapeData = buildRawMaterialSpecimen(materialId, PARTICLE_COUNT, 0x51a90001 + idx * 7919);
    rawMaterialCache.set(materialId, shapeData);
  }
  morphToShapeData(shapeData, mat.styleId, mat.styleId, SPECIMEN_EVALS[0], true, null, mat);
}

btnApplyMat.addEventListener("click", () => {
  applyRawMaterial(selectedMaterialId);
  setDrawer("none");
});

// Drawers & Modals Management
function setDrawer(which) {
  const simOpen = which === "sim" && !simulatorPanel.classList.contains("open");
  const acadOpen = which === "acad" && !academyPanel.classList.contains("open");
  const matOpen = which === "mat" && !materialsPanel.classList.contains("open");

  simulatorPanel.classList.toggle("open", simOpen);
  simulatorPanel.setAttribute("aria-hidden", String(!simOpen));
  btnSimulator.classList.toggle("active", simOpen);
  btnSimulator.setAttribute("aria-pressed", String(simOpen));

  academyPanel.classList.toggle("open", acadOpen);
  academyPanel.setAttribute("aria-hidden", String(!acadOpen));
  btnAcademy.classList.toggle("active", acadOpen);
  btnAcademy.setAttribute("aria-pressed", String(acadOpen));

  materialsPanel.classList.toggle("open", matOpen);
  materialsPanel.setAttribute("aria-hidden", String(!matOpen));
  btnMaterials.classList.toggle("active", matOpen);
  btnMaterials.setAttribute("aria-pressed", String(matOpen));

  if (simOpen || acadOpen || matOpen) {
    setBrightnessOpen(false);
  }
  if (acadOpen) {
    selectAcademyCase(activeCaseIndex);
  }
  if (matOpen) {
    renderMaterialsDrawer();
  }
}

btnMaterials.addEventListener("click", () => setDrawer("mat"));
matClose.addEventListener("click", () => setDrawer("none"));
btnSimulator.addEventListener("click", () => setDrawer("sim"));
simClose.addEventListener("click", () => setDrawer("none"));
btnAcademy.addEventListener("click", () => setDrawer("acad"));
acadClose.addEventListener("click", () => setDrawer("none"));

function setMethodologyOpen(open) {
  methodologyModal.classList.toggle("open", open);
  methodologyModal.setAttribute("aria-hidden", String(!open));
  btnMethodology.classList.toggle("active", open);
}
btnMethodology.addEventListener("click", () => setMethodologyOpen(!methodologyModal.classList.contains("open")));
methClose.addEventListener("click", () => setMethodologyOpen(false));
methodologyModal.addEventListener("click", e => {
  if (e.target === methodologyModal) setMethodologyOpen(false);
});

// 2D Ono Microscope & Phase Explode Modes
function setMicroscopeMode(active) {
  microscopeTarget = active ? 1 : 0;
  btnOnoMode.classList.toggle("active", active);
  btnOnoMode.setAttribute("aria-pressed", String(active));
  onoHud.classList.toggle("active", active);
  onoHud.setAttribute("aria-hidden", String(!active));
  if (active) {
    pointerTarget.set(0, 0);
    pointerCurrent.set(0, 0);
    pointerVelocity.set(0, 0);
    mineralGroup.rotation.set(0, 0, 0);
    camera.position.set(0, 0, 48);
    controls.target.set(0, 0, 0);
    controls.update();
  }
  syncMotionControls();
  renderDirty = true;
}
btnOnoMode.addEventListener("click", () => {
  playMicroClick();
  setMicroscopeMode(microscopeTarget < 0.5);
});

onoSliceRange.addEventListener("input", () => {
  sliceZ = Number(onoSliceRange.value);
  sharedUniforms.uSliceZ.value = sliceZ;
  onoSliceVal.textContent = `${(sliceZ * 10).toFixed(1)} µm`;
  renderDirty = true;
});

function setExplodeMode(active) {
  explodeTarget = active ? 1 : 0;
  btnExplode.classList.toggle("active", active);
  btnExplode.setAttribute("aria-pressed", String(active));
  renderDirty = true;
}
btnExplode.addEventListener("click", () => {
  const expanding = explodeTarget < 0.5;
  playExplode(expanding);
  setExplodeMode(expanding);
});

// Annotated Petrography Overlay
const SVG_NS = "http://www.w3.org/2000/svg";
const annotationProjection = new THREE.Vector3();

function createSvgElement(name, className) {
  const el = document.createElementNS(SVG_NS, name);
  if (className) el.setAttribute("class", className);
  return el;
}

function measureAnatomyCards() {
  for (const item of annotationItems) {
    const rect = item.card.getBoundingClientRect();
    item.endX = item.definition.side === "left" ? rect.right : rect.left;
    item.endY = rect.top + rect.height * 0.5;
  }
  annotationLayoutDirty = true;
}

function hideCalloutDetail() {
  calloutDetail.classList.remove("active");
  calloutDetail.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".anatomy-callout").forEach(c => c.classList.remove("selected"));
  if (isolatedRegion !== -1) setIsolatedRegion(-1);
}
calloutDetailClose.addEventListener("click", hideCalloutDetail);

function buildAnatomyOverlay() {
  anatomyCallouts.replaceChildren();
  anatomyConnectors.replaceChildren();
  hideCalloutDetail();
  annotationItems = [];
  annotationLayoutDirty = true;

  const t = I18N[currentLang];
  const defs = t.ANNOTATIONS[activeStyleId] || t.ANNOTATIONS[0];
  const anchors = resolveSpecimenAnchors(activeShapeData, defs);

  defs.forEach((def, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `anatomy-callout is-${def.side}`;
    card.style.setProperty("--callout-y", `${24 + def.lane * 26}%`);
    card.style.setProperty("--callout-delay", `${60 + index * 60}ms`);
    card.innerHTML = `<span class="callout-badge">${def.badge}</span><h2 class="callout-title">${def.title}</h2>`;
    card.addEventListener("click", () => {
      document.querySelectorAll(".anatomy-callout").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      calloutDetailBadge.textContent = def.badge;
      calloutDetailTitle.textContent = def.title;
      calloutDetailCopy.textContent = def.copy;
      calloutDetailLink.textContent = def.processLink;
      calloutDetail.classList.add("active");
      calloutDetail.setAttribute("aria-hidden", "false");
      setIsolatedRegion(def.region);
    });
    anatomyCallouts.appendChild(card);

    const group = createSvgElement("g", "connector-group");
    const underlay = createSvgElement("path", "connector-underlay");
    const line = createSvgElement("path", "connector-line");
    const energy = createSvgElement("path", "connector-energy");
    const orbit = createSvgElement("circle", "connector-orbit");
    const core = createSvgElement("circle", "connector-core");
    orbit.setAttribute("r", "5.2");
    core.setAttribute("r", "1.7");
    group.append(underlay, line, energy, orbit, core);
    anatomyConnectors.appendChild(group);

    annotationItems.push({
      definition: def,
      anchor: anchors[index],
      card,
      paths: [underlay, line, energy],
      orbit,
      core,
      endX: 0,
      endY: 0
    });
  });

  requestAnimationFrame(measureAnatomyCards);
}

function updateAnatomyConnectors() {
  if (!anatomyActive || !annotationLayoutDirty) return;
  mineralGroup.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const w = innerWidth;
  const h = innerHeight;

  for (const item of annotationItems) {
    const [ax, ay, az] = item.anchor;
    annotationProjection.set(ax, ay, az).applyMatrix4(mineralGroup.matrixWorld).project(camera);
    const sx = (annotationProjection.x * 0.5 + 0.5) * w;
    const sy = (-annotationProjection.y * 0.5 + 0.5) * h;
    const ex = item.endX;
    const ey = item.endY;
    const dx = ex - sx;
    const dy = ey - sy;
    const path = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + dx * 0.36).toFixed(1)} ${(sy + dy * 0.08).toFixed(1)}, ${(ex - dx * 0.15).toFixed(1)} ${(ey - dy * 0.22).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    for (const pEl of item.paths) pEl.setAttribute("d", path);
    item.orbit.setAttribute("cx", sx.toFixed(1));
    item.orbit.setAttribute("cy", sy.toFixed(1));
    item.core.setAttribute("cx", sx.toFixed(1));
    item.core.setAttribute("cy", sy.toFixed(1));
  }
  annotationLayoutDirty = false;
}

function setAnatomyActive(active) {
  if (active && (innerWidth <= 760 || transitioning)) return;
  if (active === anatomyActive) return;
  anatomyActive = active;
  if (active) {
    setDrawer("none");
    annotationPauseBefore = motionPaused;
    motionPaused = true;
    pointerTarget.set(0, 0);
    pointerCurrent.set(0, 0);
    pointerVelocity.set(0, 0);
    setPanelExpanded(false);
    setCameraForViewport();
    buildAnatomyOverlay();
    controls.enabled = false;
    document.body.classList.add("anatomy-active");
    anatomyOverlay.classList.add("active");
    anatomyOverlay.setAttribute("aria-hidden", "false");
    btnAnatomy.classList.add("active");
    btnAnatomy.setAttribute("aria-pressed", "true");
    btnPause.disabled = true;
    btnDrift.disabled = true;
    btnReset.disabled = true;
    btnPrev.disabled = true;
    btnNext.disabled = true;
    navDots.forEach(d => { d.disabled = true; });
  } else {
    hideCalloutDetail();
    motionPaused = annotationPauseBefore;
    controls.enabled = true;
    setCameraForViewport();
    document.body.classList.remove("anatomy-active");
    anatomyOverlay.classList.remove("active");
    anatomyOverlay.setAttribute("aria-hidden", "true");
    btnAnatomy.classList.remove("active");
    btnAnatomy.setAttribute("aria-pressed", "false");
    btnPause.disabled = false;
    btnDrift.disabled = false;
    btnReset.disabled = false;
    btnPrev.disabled = transitioning;
    btnNext.disabled = transitioning;
    navDots.forEach(d => { d.disabled = transitioning; });
  }
  renderDirty = true;
  annotationLayoutDirty = true;
  syncMotionControls();
}
btnAnatomy.addEventListener("click", () => setAnatomyActive(!anatomyActive));

// Specimen Morphing
function morphToShapeData(nextData, nextStyleId, nextSpecimenIndex, nextEvalRes, customFlag, caseIdx = null, rawMat = null) {
  if (transitioning) {
    // Geçiş sürerken gelen istek atılmaz; en son istek geçiş bitince çalışır
    queuedMorph = () => morphToShapeData(nextData, nextStyleId, nextSpecimenIndex, nextEvalRes, customFlag, caseIdx, rawMat);
    return;
  }
  if (anatomyActive) setAnatomyActive(false);

  copyDataToSlot("A", activeShapeData);
  copyDataToSlot("B", nextData);

  sharedUniforms.uCurrentShape.value = activeStyleId;
  sharedUniforms.uTargetShape.value = nextStyleId;
  sharedUniforms.uReducingTint.value = nextEvalRes.process?.reducingLevel ?? 0;
  setPalette(sharedUniforms.uPalCur, activeRawMaterial);
  sharedUniforms.uPalCurOn.value = activeRawMaterial ? 1 : 0;
  setPalette(sharedUniforms.uPalTgt, rawMat);
  sharedUniforms.uPalTgtOn.value = rawMat ? 1 : 0;

  pendingTargetData = nextData;
  pendingTargetStyleId = nextStyleId;
  pendingSpecimenIndex = nextSpecimenIndex;
  pendingEvalResult = nextEvalRes;
  pendingIsCustom = customFlag;
  pendingCustomCase = caseIdx;
  pendingRawMaterial = rawMat;

  morphProgress = 0;
  transitioning = true;
  renderDirty = true;
  playMorph(nextStyleId);
  document.body.classList.add("is-morphing");
  stateCopy.textContent = I18N[currentLang].status.morphing;
  btnPrev.disabled = true;
  btnNext.disabled = true;
  navDots.forEach(d => { d.disabled = true; });
}

function morphToPreset(index) {
  const len = SPECIMEN_SHAPES.length;
  const idx = ((index % len) + len) % len;
  if (!isCustomSpecimen && !activeRawMaterial && idx === currentSpecimenIndex) return;
  morphToShapeData(SPECIMEN_SHAPES[idx], idx, idx, SPECIMEN_EVALS[idx], false);
}

function stepNavigation(delta) {
  if (transitioning) return;
  if (activeRawMaterial) {
    const idx = Math.max(0, RAW_MATERIALS.findIndex(m => m.id === activeRawMaterial.id));
    const nextIdx = (idx + delta + RAW_MATERIALS.length) % RAW_MATERIALS.length;
    const nextMat = RAW_MATERIALS[nextIdx];
    selectedMaterialId = nextMat.id;
    if (selectedMaterialCat !== "all" && nextMat.category !== selectedMaterialCat) {
      selectedMaterialCat = "all";
    }
    if (materialsPanel.classList.contains("open")) {
      renderMaterialsDrawer();
    }
    applyRawMaterial(nextMat.id);
    return;
  }
  if (customCaseIdx !== null) {
    const cases = I18N[currentLang].ACADEMY_CASES;
    const nextIdx = (customCaseIdx + delta + cases.length) % cases.length;
    selectAcademyCase(nextIdx);
    return;
  }
  morphToPreset(currentSpecimenIndex + delta);
}

btnPrev.addEventListener("click", () => stepNavigation(-1));
btnNext.addEventListener("click", () => stepNavigation(1));
navDots.forEach(dot => dot.addEventListener("click", () => morphToPreset(Number(dot.dataset.shape))));

// Motion & View Controls
function syncMotionControls() {
  const t = I18N[currentLang];
  controls.autoRotate = driftEnabled && !motionPaused && !anatomyActive && microscopeTarget < 0.5;
  btnDrift.classList.toggle("active", driftEnabled);
  btnDrift.setAttribute("aria-pressed", String(driftEnabled));
  btnPause.classList.toggle("active", motionPaused);
  btnPause.setAttribute("aria-pressed", String(motionPaused));
  btnPause.querySelector("svg").innerHTML = motionPaused
    ? '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>'
    : '<path d="M9 5v14M15 5v14"/>';
  tipPause.textContent = anatomyActive
    ? t.controls.anatomyPauseTip
    : motionPaused
      ? t.controls.resumeTip
      : t.controls.pauseTip;
  simulationStatus.textContent = microscopeTarget > 0.5
    ? t.status.ono
    : anatomyActive
      ? t.status.anatomy
      : motionPaused
        ? t.status.paused
        : t.status.live;
  if (!transitioning) {
    stateCopy.textContent = anatomyActive
      ? t.status.anatomy
      : motionPaused
        ? t.status.suspendedMotion
        : t.status.activeMotion;
  }
}

btnDrift.addEventListener("click", () => {
  if (anatomyActive) return;
  driftEnabled = !driftEnabled;
  syncMotionControls();
});

btnPause.addEventListener("click", () => {
  if (anatomyActive) return;
  motionPaused = !motionPaused;
  syncMotionControls();
});

btnReset.addEventListener("click", () => {
  pointerTarget.set(0, 0);
  pointerCurrent.set(0, 0);
  pointerVelocity.set(0, 0);
  mineralGroup.rotation.set(0, 0, 0);
  controls.target.set(0, 0, 0);
  setCameraForViewport();
  renderDirty = true;
});

function setSceneBrightness(pct) {
  const clamped = Math.max(40, Math.min(150, Number(pct) || 100));
  const scale = clamped / 100;
  renderer.toneMappingExposure = 1.25 * scale;
  unrealBloomPass.strength = 1.18 * scale;
  bloomCompositePass.uniforms.uBloomGain.value = 1.05 * (0.65 + 0.35 * scale);
  brightnessRange.value = String(clamped);
  brightnessVal.textContent = `${Math.round(clamped)}%`;
  renderDirty = true;
}

function setBrightnessOpen(open) {
  brightnessPopover.classList.toggle("open", open);
  brightnessPopover.setAttribute("aria-hidden", String(!open));
  btnBrightness.classList.toggle("active", open);
  btnBrightness.setAttribute("aria-pressed", String(open));
}

btnBrightness.addEventListener("click", event => {
  event.stopPropagation();
  setBrightnessOpen(!brightnessPopover.classList.contains("open"));
});
brightnessRange.addEventListener("input", () => setSceneBrightness(brightnessRange.value));
btnBrightnessReset.addEventListener("click", () => setSceneBrightness(100));
document.addEventListener("pointerdown", event => {
  if (brightnessPopover.classList.contains("open") && !event.target.closest(".dock-pop-wrap")) {
    setBrightnessOpen(false);
  }
});

// ---- Image export (PNG, screen or print colours, optional caption band) ----
const imageExporter = createImageExporter({
  renderer,
  finalComposer,
  sharedUniforms,
  isMobile,
  getViewport: () => ({ w: innerWidth, h: innerHeight }),
  renderFrame: () => {
    camera.layers.set(BLOOM_LAYER);
    bloomComposer.render();
    camera.layers.enableAll();
    finalComposer.render();
  },
  markDirty: () => { renderDirty = true; },
  getViewKey: () => (microscopeTarget > 0.5 ? "ono" : "3d"),
  getCaption: () => {
    const t = I18N[currentLang];
    const { phases } = getActivePhaseList();
    const lines = [];
    if (activeRawMaterial) {
      const ml = activeRawMaterial[currentLang];
      lines.push(`${ml.formula}`);
      lines.push(`${ml.tag}`);
    } else if (!isHydrationStyle(activeStyleId) && activeEvalResult) {
      const ph = activeEvalResult.phases;
      const mo = activeEvalResult.moduli;
      lines.push(`Bogue (ASTM C150 A1): C₃S ${ph.c3s.toFixed(1)}% · C₂S ${ph.c2s.toFixed(1)}% · C₃A ${ph.c3a.toFixed(1)}% · C₄AF ${ph.c4af.toFixed(1)}%`);
      if (mo) lines.push(`LSF ${mo.lsf.toFixed(1)} · SM ${mo.sm.toFixed(2)} · AM ${mo.am.toFixed(2)} · ${currentLang === "tr" ? "1450 °C sıvı faz" : "1450 °C liquid"} ≈ ${ph.liquid1450.toFixed(1)}%`);
    }
    return {
      kicker: `${t.controls.exportKicker} · ${microscopeTarget > 0.5 ? t.controls.viewOno : t.controls.view3D}`,
      title: infoTitle.textContent.trim(),
      subtitle: infoSubtitle.textContent.trim(),
      phases: phases.map(p => ({ name: p.name, color: p.color })),
      lines,
      disclaimer: t.controls.exportDisclaimer,
      url: "akaslan.github.io/clinker-mineralogy-atlas"
    };
  }
});

function setExportOpen(open) {
  exportPopover.classList.toggle("open", open);
  exportPopover.setAttribute("aria-hidden", String(!open));
  btnExport.classList.toggle("active", open);
  btnExport.setAttribute("aria-pressed", String(open));
  if (open) setBrightnessOpen(false);
}
btnExport.addEventListener("click", event => {
  event.stopPropagation();
  setExportOpen(!exportPopover.classList.contains("open"));
});
document.addEventListener("pointerdown", event => {
  if (exportPopover.classList.contains("open") && !event.target.closest(".dock-pop-wrap")) {
    setExportOpen(false);
  }
});

btnExportRun.addEventListener("click", async () => {
  const t = I18N[currentLang];
  if (transitioning) {
    exportNote.textContent = t.controls.exportWait;
    return;
  }
  btnExportRun.disabled = true;
  exportNote.textContent = t.controls.exportBusy;
  // let the label paint before the heavy render
  await new Promise(r => setTimeout(r, 60));
  try {
    const result = await imageExporter.exportImage({
      size: exportSize.value,
      mode: exportMode.value,
      caption: exportCaptionBox.checked
    });
    imageExporter.download(result);
    exportNote.textContent = `${t.controls.exportDone} · ${result.width}×${result.height}`;
  } catch (err) {
    console.error("Image export failed", err);
    exportNote.textContent = t.controls.exportFail;
  } finally {
    btnExportRun.disabled = false;
  }
});

function syncExportLabels() {
  const t = I18N[currentLang].controls;
  document.getElementById("tip-export").textContent = t.exportTip;
  document.getElementById("lbl-export-head").textContent = t.exportHead;
  document.getElementById("lbl-export-size").textContent = t.exportSizeLabel;
  document.getElementById("lbl-export-mode").textContent = t.exportModeLabel;
  document.getElementById("lbl-export-caption").textContent = t.exportCaptionLabel;
  btnExportRun.textContent = t.exportRun;
  [...exportSize.options].forEach(o => { o.textContent = t.exportSizes[o.value]; });
  [...exportMode.options].forEach(o => { o.textContent = t.exportModes[o.value]; });
  exportNote.textContent = "";
}

function syncSoundControl() {
  const on = isSoundEnabled();
  const t = I18N[currentLang];
  btnSound.classList.toggle("active", on);
  btnSound.setAttribute("aria-pressed", String(on));
  btnSound.querySelector("svg").innerHTML = on
    ? '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>'
    : '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/>';
  tipSound.textContent = on ? t.controls.soundOnTip : t.controls.soundOffTip;
}

btnSound.addEventListener("click", () => {
  toggleSound();
  syncSoundControl();
});

function setCameraForViewport() {
  const aspect = innerWidth / innerHeight;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  const baseDist = aspect < 0.7 ? 64 : aspect < 1.05 ? 54 : 49;
  const dist = anatomyActive ? baseDist * 1.1 : baseDist;
  camera.position.set(0, 0, dist);
  controls.target.set(0, 0, 0);
  controls.minDistance = 22;
  controls.maxDistance = 105;
  controls.update();
  renderDirty = true;
}

function resize() {
  if (innerWidth <= 760 && anatomyActive) setAnatomyActive(false);
  const pixelRatio = Math.min(devicePixelRatio, maxPixelRatio);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(innerWidth, innerHeight);
  bloomComposer.setPixelRatio(Math.min(1, pixelRatio * 0.68));
  bloomComposer.setSize(innerWidth, innerHeight);
  finalComposer.setPixelRatio(pixelRatio);
  finalComposer.setSize(innerWidth, innerHeight);
  sharedUniforms.uPixelRatio.value = renderer.getPixelRatio();
  setCameraForViewport();
  if (anatomyActive) requestAnimationFrame(measureAnatomyCards);
  renderDirty = true;
}
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => {
  lastFrameTime = performance.now();
  renderDirty = true;
});

// Language Switching (TR / EN)
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = I18N[lang];

  btnLang.querySelectorAll("span[data-lang]").forEach(s => {
    s.classList.toggle("active", s.dataset.lang === lang);
  });

  brandName.textContent = t.brand.name;
  brandEdition.textContent = t.brand.edition;
  loaderTitle.textContent = t.brand.loaderTitle;
  loaderSub.textContent = t.brand.loaderSub;

  lblOnoMode.textContent = t.controls.viewOno;
  lblExplode.textContent = t.controls.explode;
  lblMaterials.textContent = t.controls.materials;
  lblSimulator.textContent = t.controls.simulator;
  lblAcademy.textContent = t.controls.academy;
  tipDrift.textContent = t.controls.driftTip;
  tipReset.textContent = t.controls.resetTip;
  tipAnatomy.textContent = anatomyActive ? t.controls.anatomyCloseTip : t.controls.anatomyTip;
  tipMethodology.textContent = t.controls.methodology;
  tipBrightness.textContent = t.controls.brightnessTip;
  lblBrightness.textContent = t.controls.brightnessLabel;
  brightnessRange.setAttribute("aria-label", t.controls.brightnessLabel);
  btnBrightnessReset.textContent = t.controls.brightnessReset;
  syncExportLabels();
  syncSoundControl();
  navSelectedLabel.textContent = t.controls.selectedLabel;
  interactionHint.innerHTML = t.controls.hint;

  lblPhaseShare.textContent = t.info.phaseShareLabel;
  lblPhaseFilterTitle.textContent = t.info.phaseFilterTitle;
  lblMorph.textContent = t.info.morphologyLabel;
  lblProc.textContent = t.info.processLabel;
  lblQual.textContent = t.info.qualityLabel;

  simTitle.textContent = t.simulator.title;
  simSubtitle.textContent = t.simulator.subtitle;
  simPresetsLabel.textContent = t.simulator.presetsLabel;
  lblSimBasis.textContent = t.simulator.basisLabel;
  tabBasisClinker.textContent = t.simulator.basisClinker;
  tabBasisCement.textContent = t.simulator.basisCement;
  tabBasisCement.title = t.simulator.basisHint;
  tabBasisClinker.title = t.simulator.basisHint;
  tabModuli.textContent = t.simulator.tabModuli;
  tabOxides.textContent = t.simulator.tabOxides;
  simChemLabel.textContent = t.simulator.chemSection;
  simProcessLabel.textContent = t.simulator.processSection;
  simHydrationLabel.textContent = t.simulator.hydrationSection;
  simKpiLabel.textContent = t.simulator.kpiSection;
  simKpiDisclaimer.textContent = t.simulator.kpiDisclaimer;
  btnApplySim.textContent = t.simulator.applyBtn;
  btnSimHide.textContent = t.simulator.hideBtn;

  renderOnoLegend();
  renderMethodologyModal();
  renderMaterialsDrawer();
  buildSimulatorControls();
  renderAcademy();
  updateInfoPanel();
  syncMotionControls();
  if (anatomyActive) buildAnatomyOverlay();
}

btnLang.addEventListener("click", () => {
  applyLanguage(currentLang === "tr" ? "en" : "tr");
});

// Keyboard Shortcuts
window.addEventListener("keydown", event => {
  if (event.target.closest("input, textarea, select")) return;
  if (event.key === "Escape") {
    if (brightnessPopover.classList.contains("open")) { setBrightnessOpen(false); return; }
    if (methodologyModal.classList.contains("open")) { setMethodologyOpen(false); return; }
    if (anatomyActive) { setAnatomyActive(false); return; }
    if (simulatorPanel.classList.contains("open") || academyPanel.classList.contains("open") || materialsPanel.classList.contains("open")) { setDrawer("none"); return; }
  }
  if (!anatomyActive && event.key === "ArrowLeft") stepNavigation(-1);
  if (!anatomyActive && event.key === "ArrowRight") stepNavigation(1);
  if (event.code === "Space" && !event.target.closest("button")) {
    event.preventDefault();
    if (!anatomyActive) {
      motionPaused = !motionPaused;
      syncMotionControls();
    }
  }
  if (event.key.toLowerCase() === "m") setMicroscopeMode(microscopeTarget < 0.5);
  if (event.key.toLowerCase() === "e") setExplodeMode(explodeTarget < 0.5);
  if (event.key.toLowerCase() === "r") btnReset.click();
});

// Initialize & Animation Loop
resize();
applyLanguage("tr");

function animate(frameTime = performance.now()) {
  requestAnimationFrame(animate);
  const rawDelta = Math.max((frameTime - lastFrameTime) / 1000, 0);
  const delta = Math.min(rawDelta, 0.05);
  lastFrameTime = frameTime;

  if (!motionPaused) simulationTime += delta;

  if (frameTime - lastPointerMoveTime > 150) {
    pointerTarget.multiplyScalar(Math.exp(-delta * 1.1));
  }
  pointerSpring.copy(pointerTarget).sub(pointerCurrent).multiplyScalar(18.0 * delta);
  pointerVelocity.add(pointerSpring).multiplyScalar(Math.exp(-5.15 * delta));
  pointerCurrent.addScaledVector(pointerVelocity, delta);

  mineralGroup.rotation.x = -pointerCurrent.y * 0.065;
  mineralGroup.rotation.y = pointerCurrent.x * 0.09;

  if (!motionPaused) {
    field.rotation.y += delta * 0.007;
  }

  // Smooth shader lerps for Explode & 2D Ono Microscope
  const prevExplode = explodeCurrent;
  const prevMicro = microscopeCurrent;
  explodeCurrent = THREE.MathUtils.lerp(explodeCurrent, explodeTarget, 1 - Math.exp(-delta * 6.5));
  microscopeCurrent = THREE.MathUtils.lerp(microscopeCurrent, microscopeTarget, 1 - Math.exp(-delta * 7.5));
  if (Math.abs(explodeCurrent - explodeTarget) < 0.001) explodeCurrent = explodeTarget;
  if (Math.abs(microscopeCurrent - microscopeTarget) < 0.001) microscopeCurrent = microscopeTarget;

  sharedUniforms.uExplode.value = explodeCurrent;
  sharedUniforms.uMicroscopeMode.value = microscopeCurrent;

  const controlsChanged = anatomyActive ? false : controls.update();
  updateAnatomyConnectors();

  if (transitioning) {
    // Geçiş süresi duvar saatine bağlı: düşük fps'te de ~2.4 sn'de biter (kare başına en fazla 0.5 sn ilerler)
    morphProgress += Math.min(rawDelta, 0.5) * 0.42;
    if (morphProgress >= 1) {
      morphProgress = 0;
      transitioning = false;
      copyDataToSlot("A", pendingTargetData);
      activeShapeData = pendingTargetData;
      activeStyleId = pendingTargetStyleId;
      currentSpecimenIndex = pendingSpecimenIndex;
      activeEvalResult = pendingEvalResult;
      isCustomSpecimen = pendingIsCustom;
      customCaseIdx = pendingCustomCase;
      activeRawMaterial = pendingRawMaterial;

      sharedUniforms.uCurrentShape.value = activeStyleId;
      sharedUniforms.uTargetShape.value = activeStyleId;
      setPalette(sharedUniforms.uPalCur, activeRawMaterial);
      sharedUniforms.uPalCurOn.value = activeRawMaterial ? 1 : 0;
      sharedUniforms.uPalTgtOn.value = activeRawMaterial ? 1 : 0;
      setPalette(sharedUniforms.uPalTgt, activeRawMaterial);
      isolatedRegion = -1;
      sharedUniforms.uIsolateRegion.value = -1.0;

      document.body.classList.remove("is-morphing");
      btnPrev.disabled = false;
      btnNext.disabled = false;
      navDots.forEach(d => { d.disabled = false; });
      updateInfoPanel();
      syncMotionControls();
      if (queuedMorph) {
        const run = queuedMorph;
        queuedMorph = null;
        run();
      }
    }
  }

  sharedUniforms.uTime.value = simulationTime;
  sharedUniforms.uMorphProgress.value = morphProgress;
  sharedUniforms.uInteraction.value.copy(pointerCurrent);

  const lerpingShader = Math.abs(explodeCurrent - prevExplode) > 0.0001 || Math.abs(microscopeCurrent - prevMicro) > 0.0001;
  const pointerMoving = pointerVelocity.lengthSq() > 0.000001 || pointerTarget.distanceToSquared(pointerCurrent) > 0.000001;
  const shouldRender = !document.hidden && (!motionPaused || transitioning || controlsChanged || pointerMoving || lerpingShader || renderDirty);

  if (shouldRender) {
    camera.layers.set(BLOOM_LAYER);
    bloomComposer.render();
    camera.layers.enableAll();
    finalComposer.render();
    renderDirty = false;
  }

  if (firstFrame) {
    firstFrame = false;
    requestAnimationFrame(() => loader.classList.add("is-ready"));
  }
}

animate();
