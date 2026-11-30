/**
 * Optional ambient sound for the atlas. Muted by default; every sound is synthesised
 * with Web Audio (no audio assets). The sound follows the physics of the particle
 * morph: dispersion = open, airy filtered noise; coalescence = the filter closes and a
 * low tone rises; settling = one soft low thud. Specimen family only changes pitch and
 * filter colour (dry stone for clinker, water drips for hydration, dusty for SCM/raw).
 */

let ctx = null;
let dryBus = null;
let wetBus = null;
let noiseBuffer = null;
let enabled = false;

const MORPH_SECONDS = 2.4; // matches morphProgress += dt * 0.42

// "heptapod" = deep vocal call shaped by the morph; "mineral" = dry stone/water/dust palette.
// To go back to the mineral sound, change this one word.
let soundTheme = "heptapod";
export function setSoundTheme(name) {
  soundTheme = name === "mineral" ? "mineral" : "heptapod";
}
export function getSoundTheme() {
  return soundTheme;
}

const TONES = {
  clinker: { base: 55, air: 1800, grit: 520 },
  hydration: { base: 73.4, air: 2600, grit: 900 },
  scm: { base: 65.4, air: 3200, grit: 700 }
};

function toneFor(styleId) {
  if (styleId === 3) return TONES.hydration;
  if (styleId === 4) return TONES.scm;
  return TONES.clinker;
}

function buildRoomImpulse(audioCtx, seconds = 1.6) {
  const rate = audioCtx.sampleRate;
  const len = Math.floor(rate * seconds);
  const impulse = audioCtx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.6);
      lp = lp * 0.88 + (Math.random() * 2 - 1) * 0.12;
      data[i] = lp * env;
    }
  }
  return impulse;
}

function getContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 14;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.25;

    const master = ctx.createGain();
    master.gain.value = 0.8;
    comp.connect(master);
    master.connect(ctx.destination);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.7;
    dryBus.connect(comp);

    const convolver = ctx.createConvolver();
    convolver.buffer = buildRoomImpulse(ctx);
    wetBus = ctx.createGain();
    wetBus.gain.value = 0.35;
    wetBus.connect(convolver);
    convolver.connect(comp);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function getNoiseBuffer(audioCtx) {
  if (noiseBuffer && noiseBuffer.sampleRate === audioCtx.sampleRate) return noiseBuffer;
  const len = Math.floor(audioCtx.sampleRate * 3);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.025) * 1.4;
  }
  noiseBuffer = buf;
  return buf;
}

function route(audioCtx, node, pan = 0, wet = 0.5) {
  let src = node;
  if (pan !== 0 && typeof audioCtx.createStereoPanner === "function") {
    const p = audioCtx.createStereoPanner();
    p.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), audioCtx.currentTime);
    node.connect(p);
    src = p;
  }
  src.connect(dryBus);
  if (wet > 0) {
    const send = audioCtx.createGain();
    send.gain.value = wet;
    src.connect(send);
    send.connect(wetBus);
  }
}

/** Filtered noise whose centre frequency glides from fA to fB while the level swells and fades. */
function noiseSweep(audioCtx, t0, dur, fA, fB, q, peak, peakAt = 0.5, type = "bandpass") {
  const src = audioCtx.createBufferSource();
  src.buffer = getNoiseBuffer(audioCtx);
  src.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = type;
  filter.Q.setValueAtTime(q, t0);
  filter.frequency.setValueAtTime(fA, t0);
  filter.frequency.exponentialRampToValueAtTime(fB, t0 + dur);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + dur * peakAt);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(gain);
  route(audioCtx, gain, 0, 0.4);
  src.start(t0, Math.random() * 0.5);
  src.stop(t0 + dur + 0.05);
}

/** Pure sine with an exponential pitch glide and a smooth attack/release. */
function tone(audioCtx, t0, dur, fA, fB, peak, attack = 0.25, pan = 0, wet = 0.6) {
  const osc = audioCtx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(fA, t0);
  osc.frequency.exponentialRampToValueAtTime(fB, t0 + dur);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(attack, dur * 0.6));
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  route(audioCtx, gain, pan, wet);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Short band-passed noise grain: a dry mineral tick. */
function grain(audioCtx, t0, dur, freq, q, peak, pan = 0) {
  const src = audioCtx.createBufferSource();
  src.buffer = getNoiseBuffer(audioCtx);
  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, t0);
  filter.Q.setValueAtTime(q, t0);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.004, dur * 0.3));
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(gain);
  route(audioCtx, gain, pan, 0.45);
  src.start(t0, Math.random() * 2);
  src.stop(t0 + dur + 0.02);
}

/** Soft low thud when particles settle into the crystal. */
function thud(audioCtx, t0, base, peak) {
  tone(audioCtx, t0, 0.5, base * 1.6, base * 0.8, peak, 0.012, 0, 0.35);
}

/** Water-drip: a short rising sine blip, used for the hydration family. */
function drip(audioCtx, t0, freq, peak, pan) {
  tone(audioCtx, t0, 0.22, freq, freq * 1.25, peak, 0.012, pan, 0.8);
}

/**
 * "heptapod" theme: the original deep dual-formant vocal call, now shaped by the morph.
 * The voice rises and opens during dispersion, then falls and closes during coalescence.
 */
function heptapodCall(audioCtx, startOffset, tPeak, tEnd, f0Start, f0Mid, f0End, gainPeak, pan = 0) {
  const t0 = audioCtx.currentTime + startOffset;

  const glottal = audioCtx.createOscillator();
  glottal.type = "sawtooth";
  glottal.frequency.setValueAtTime(f0Start, t0);
  glottal.frequency.exponentialRampToValueAtTime(f0Mid, t0 + tPeak);
  glottal.frequency.exponentialRampToValueAtTime(f0End, t0 + tEnd);

  const lfo = audioCtx.createOscillator();
  const lfoGain = audioCtx.createGain();
  lfo.type = "sine";
  lfo.frequency.setValueAtTime(4.8, t0);
  lfoGain.gain.setValueAtTime(1.6, t0);
  lfo.connect(lfoGain);
  lfoGain.connect(glottal.frequency);

  const sub = audioCtx.createOscillator();
  const subGain = audioCtx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(f0Start, t0);
  sub.frequency.exponentialRampToValueAtTime(f0Mid, t0 + tPeak);
  sub.frequency.exponentialRampToValueAtTime(f0End, t0 + tEnd);
  subGain.gain.setValueAtTime(0.0001, t0);
  subGain.gain.linearRampToValueAtTime(gainPeak * 0.85, t0 + 0.25);
  subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + tEnd);
  sub.connect(subGain);
  route(audioCtx, subGain, pan, 0.6);

  const preLP = audioCtx.createBiquadFilter();
  preLP.type = "lowpass";
  preLP.frequency.setValueAtTime(1350, t0);
  glottal.connect(preLP);

  const f1 = audioCtx.createBiquadFilter();
  f1.type = "bandpass";
  f1.Q.setValueAtTime(4.6, t0);
  f1.frequency.setValueAtTime(250, t0);
  f1.frequency.exponentialRampToValueAtTime(480, t0 + tPeak);
  f1.frequency.exponentialRampToValueAtTime(205, t0 + tEnd);
  const g1 = audioCtx.createGain();
  g1.gain.setValueAtTime(0.0001, t0);
  g1.gain.linearRampToValueAtTime(gainPeak, t0 + 0.24);
  g1.gain.setValueAtTime(gainPeak * 0.9, t0 + tPeak);
  g1.gain.exponentialRampToValueAtTime(0.0001, t0 + tEnd);

  const f2 = audioCtx.createBiquadFilter();
  f2.type = "bandpass";
  f2.Q.setValueAtTime(5.4, t0);
  f2.frequency.setValueAtTime(670, t0);
  f2.frequency.exponentialRampToValueAtTime(1140, t0 + tPeak);
  f2.frequency.exponentialRampToValueAtTime(460, t0 + tEnd);
  const g2 = audioCtx.createGain();
  g2.gain.setValueAtTime(0.0001, t0);
  g2.gain.linearRampToValueAtTime(gainPeak * 0.56, t0 + 0.28);
  g2.gain.setValueAtTime(gainPeak * 0.52, t0 + tPeak);
  g2.gain.exponentialRampToValueAtTime(0.0001, t0 + tEnd);

  preLP.connect(f1);
  f1.connect(g1);
  route(audioCtx, g1, pan, 0.7);
  preLP.connect(f2);
  f2.connect(g2);
  route(audioCtx, g2, pan, 0.7);

  lfo.start(t0);
  glottal.start(t0);
  sub.start(t0);
  const stopAt = t0 + tEnd + 0.04;
  lfo.stop(stopAt);
  glottal.stop(stopAt);
  sub.stop(stopAt);
}

function heptapodMorph(audioCtx) {
  const t0 = audioCtx.currentTime;
  const split = MORPH_SECONDS * 0.42;
  const rest = MORPH_SECONDS - split;

  // Dispersion: the voice rises and its vowel opens while the air brightens.
  heptapodCall(audioCtx, 0.0, split * 0.92, split + 0.15, 50, 74, 66, 0.040, -0.06);
  noiseSweep(audioCtx, t0, split + 0.2, 150, 980, 1.15, 0.034, 0.6);
  // Coalescence: the voice falls and closes while the air narrows into the crystal.
  heptapodCall(audioCtx, split, rest * 0.2, rest, 66, 56, 40, 0.040, 0.08);
  noiseSweep(audioCtx, t0 + split, rest, 980, 135, 1.15, 0.032, 0.3);

  for (let i = 0; i < 8; i++) {
    const p = i / 7;
    grain(audioCtx, t0 + 0.04 + p * (split - 0.05), 0.02, 230 + p * 410 + ((i * 137) % 110), 4.8, 0.02, (i % 2 ? 1 : -1) * (0.12 + p * 0.7));
  }
  for (let i = 0; i < 8; i++) {
    const p = i / 7;
    grain(audioCtx, t0 + split + Math.pow(p, 0.85) * rest * 0.9, 0.022, 620 - p * 400 + ((i * 113) % 95), 5.0, 0.02, (i % 2 ? -1 : 1) * (1 - p) * 0.8);
  }
  thud(audioCtx, t0 + MORPH_SECONDS - 0.05, 46, 0.07);
}

export function isSoundEnabled() {
  return enabled;
}

export function toggleSound() {
  enabled = !enabled;
  if (enabled) {
    const audioCtx = getContext();
    if (audioCtx) {
      const t = audioCtx.currentTime;
      tone(audioCtx, t, 0.9, 110, 82.4, 0.03, 0.08, 0, 0.5);
    }
  }
  return enabled;
}

/**
 * Plays the scatter and gather sound for a specimen morph.
 * styleId: 0-2 clinker, 3 hydration, 4 SCM / raw materials (anything else falls back to clinker).
 */
export function playMorph(styleId = 0) {
  if (!enabled) return;
  const audioCtx = getContext();
  if (!audioCtx) return;
  if (soundTheme === "heptapod") {
    heptapodMorph(audioCtx);
    return;
  }
  const tn = toneFor(styleId);
  const t0 = audioCtx.currentTime;
  const split = MORPH_SECONDS * 0.42; // scatter ends, coalescence starts
  const rest = MORPH_SECONDS - split;

  // Scatter: open, airy noise that brightens as particles spread out.
  noiseSweep(audioCtx, t0, split + 0.3, tn.grit, tn.air, 0.9, 0.05, 0.6);
  // Coalescence: the same air narrows and falls while a low tone rises.
  noiseSweep(audioCtx, t0 + split, rest, tn.air * 0.7, tn.base * 4, 1.6, 0.04, 0.35);
  tone(audioCtx, t0 + split * 0.6, rest + 0.3, tn.base * 1.2, tn.base * 2, 0.034, rest * 0.8);

  if (styleId === 3) {
    // Hydration: sparse water drips while the particles gather.
    // Three soft, irregular drops at low pitch so they read as moisture, not as notes.
    const drops = [[0.12, 330, 0.7], [0.38, 270, 0.5], [0.66, 300, 0.85]];
    drops.forEach(([p, f, amp], i) => {
      drip(audioCtx, t0 + split + p * rest, f, 0.007 * amp, (i % 2 ? 1 : -1) * 0.4);
    });
  } else {
    // Dry mineral ticks drift outward, then inward.
    for (let i = 0; i < 6; i++) {
      const p = i / 5;
      grain(audioCtx, t0 + 0.05 + p * split, 0.02, tn.grit + p * 300, 4.5, 0.018, (i % 2 ? 1 : -1) * (0.2 + p * 0.6));
    }
    for (let i = 0; i < 6; i++) {
      const p = i / 5;
      grain(audioCtx, t0 + split + p * rest * 0.85, 0.02, tn.grit + 300 - p * 300, 4.5, 0.016, (i % 2 ? -1 : 1) * (1 - p) * 0.6);
    }
  }

  // Settle.
  thud(audioCtx, t0 + MORPH_SECONDS - 0.05, tn.base, 0.07);
}

/** Explode / collapse toggle (3D inspect). */
export function playExplode(expanding) {
  if (!enabled) return;
  const audioCtx = getContext();
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime;
  if (soundTheme === "heptapod") {
    if (expanding) {
      heptapodCall(audioCtx, 0, 0.34, 0.72, 52, 68, 58, 0.034);
      noiseSweep(audioCtx, t0, 0.8, 160, 940, 1.15, 0.03, 0.55);
    } else {
      heptapodCall(audioCtx, 0, 0.14, 0.74, 66, 52, 40, 0.034);
      noiseSweep(audioCtx, t0, 0.8, 860, 135, 1.15, 0.03, 0.3);
      thud(audioCtx, t0 + 0.7, 46, 0.05);
    }
    return;
  }
  if (expanding) {
    noiseSweep(audioCtx, t0, 0.8, 400, 2400, 0.9, 0.045, 0.55);
    for (let i = 0; i < 5; i++) {
      const p = i / 4;
      grain(audioCtx, t0 + 0.03 + p * 0.45, 0.02, 520 + p * 380, 4.5, 0.016, (i % 2 ? 1 : -1) * (0.2 + p * 0.6));
    }
  } else {
    noiseSweep(audioCtx, t0, 0.8, 2200, 300, 1.4, 0.04, 0.3);
    for (let i = 0; i < 5; i++) {
      const p = i / 4;
      grain(audioCtx, t0 + 0.03 + p * 0.45, 0.02, 880 - p * 380, 4.5, 0.015, (i % 2 ? -1 : 1) * (1 - p) * 0.6);
    }
    thud(audioCtx, t0 + 0.75, 55, 0.05);
  }
}

/** Correct answer in the academy: two soft rising notes. */
export function playCaseCorrect() {
  if (!enabled) return;
  const audioCtx = getContext();
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime;
  if (soundTheme === "heptapod") {
    heptapodCall(audioCtx, 0, 0.22, 0.56, 73.4, 82.4, 65.4, 0.028);
    return;
  }
  tone(audioCtx, t0, 0.5, 196, 196, 0.03, 0.02, 0, 0.6);
  tone(audioCtx, t0 + 0.12, 0.6, 293.7, 293.7, 0.026, 0.02, 0, 0.6);
}

/** Small UI tick. */
export function playMicroClick() {
  if (!enabled) return;
  const audioCtx = getContext();
  if (!audioCtx) return;
  grain(audioCtx, audioCtx.currentTime, 0.02, 420, 4.2, 0.02, 0);
}
