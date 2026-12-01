/**
 * Dual-Pass Selective-Bloom GLSL Shaders for Clinker & Hydration Mineralogy.
 * Uses Dual-Slot Ping-Pong attributes (8 vertex attributes total, well below WebGL 16-attribute limit).
 */

export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uMorphProgress;
uniform int uCurrentShape;
uniform int uTargetShape;
uniform float uPixelRatio;
uniform float uPointScale;
uniform vec2 uInteraction;
uniform float uIsolateRegion;
uniform float uExplode;
uniform float uMicroscopeMode;
uniform float uSliceZ;
uniform float uReducingTint;
uniform vec3 uPalCur[6];
uniform vec3 uPalTgt[6];
uniform float uPalCurOn;
uniform float uPalTgtOn;

attribute vec3 aPositionB;
attribute vec4 aMetaA;
attribute vec4 aMetaB;
attribute vec3 aFlowA;
attribute vec3 aFlowB;
attribute vec3 aNormalA;
attribute vec3 aNormalB;

varying vec3 vColor;
varying vec3 vNormalVS;
varying vec2 vTangentVS;
varying float vAlpha;
varying float vEnergy;
varying float vDepth;
varying float vPointSize;
varying float vClass;
varying float vSliceDist;

#define PI 3.14159265359
#define TAU 6.28318530718

float smoother(float t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float saturate(float value) {
  return clamp(value, 0.0, 1.0);
}

float hash11(float value) {
  return fract(sin(value * 127.1 + 31.7) * 43758.5453123);
}

float hash31(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

float pulseBand(float value, float center, float width) {
  float d = abs(fract(value - center + 0.5) - 0.5);
  return 1.0 - smoothstep(width * 0.42, width, d);
}

mat3 rotateY(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

float shapeRole(int shape, vec4 meta) {
  float r = meta.x;
  if (shape <= 2) {
    if (r < 0.5) return 0.0;
    if (r < 1.5) return 3.0;
    if (r < 3.5) return 1.0;
    if (r < 4.5) return 4.0;
    return 5.0;
  }
  return r;
}

float shapeClass(int shape, vec4 meta) {
  float r = meta.x;
  if (shape <= 2) {
    // Prismatic / lath C3A when c3aPrismaticIndex (meta.w) is high -> elongated fiber class 1
    if (r > 1.5 && r < 2.5 && meta.w > 0.42) return 1.0;
    // Polyhedral Alite facets -> sharp crystal shard class 3
    if (r < 0.5) return 3.0;
    // Periclase / f-CaO -> spherical/nodular class 0
    if (r > 3.5 && r < 4.5) return 0.0;
    // Pore / trace -> droplet class 2
    if (r > 4.5) return 2.0;
    return 0.0;
  }
  // Hydration / SCM:
  // Ettringite needles (r == 2) & fibrous C-S-H (r == 1) -> elongated class 1
  if (r > 1.5 && r < 2.5) return 1.0;
  if (r > 0.5 && r < 1.5) return 1.0;
  // Capillary ion packets (r == 5) -> comet class 2
  if (r > 4.5) return 2.0;
  // Hexagonal Portlandite & clinker cores -> crystal facet class 3
  if (r < 0.5 || (r > 2.5 && r < 3.5)) return 3.0;
  return 0.0;
}

vec3 animateMineral(int shape, vec3 p, vec4 meta, vec3 flow, vec3 normal) {
  float r = meta.x;
  float phase = meta.z * TAU;

  if (shape <= 2) {
    // Subtle crystalline breath + slow thermal interstitial pulse + pore circulation
    float breath = sin(uTime * 0.42 + r * 0.9) * 0.014;
    p *= 1.0 + breath * (r < 1.5 ? 0.55 : 1.0);
    if (r > 4.5) {
      p += flow * sin(uTime * 0.75 + phase) * 0.09;
    } else if (r > 3.5 && r < 4.5 && meta.z < 0.65) {
      // Subtle warning pulse on reactive Free CaO pockets
      p += normal * sin(uTime * 1.45 + phase) * 0.055;
    }
    p = rotateY(sin(uTime * 0.065) * 0.04) * p;
    return p;
  }

  // Hydration & SCM motion: C-S-H fibril sway, Ettringite crystal breath, capillary ion flow
  if (r > 0.5 && r < 1.5) {
    p += normal * sin(uTime * 0.85 + phase + meta.y * 4.0) * 0.085;
  } else if (r > 1.5 && r < 2.5) {
    float needlePulse = sin(uTime * 1.15 - meta.y * 3.5 + phase) * 0.05 * meta.y;
    p += flow * needlePulse;
  } else if (r > 4.5) {
    float travel = fract(meta.y + uTime * 0.09 + meta.z * 0.23);
    p += flow * (travel - 0.5) * 0.68;
  } else {
    p += normal * sin(uTime * 0.45 + phase) * 0.025;
  }
  p = rotateY(sin(uTime * 0.055 + 0.5) * 0.035) * p;
  return p;
}

vec3 clinkerColor3D(int shape, vec4 meta, vec3 p, vec3 flow) {
  float r = meta.x;
  float isOverburned = shape == 1 ? 1.0 : 0.0;
  float isUnderburned = shape == 2 ? 1.0 : 0.0;

  if (r < 0.5) {
    // Alite C3S: faceted cyan-sapphire crystals; glowing rim when resorbed (meta.w > 0.85)
    vec3 base = mix(vec3(0.08, 0.46, 0.96), vec3(0.24, 0.88, 1.06), 0.25 + 0.75 * meta.y);
    if (isOverburned > 0.5) {
      base = mix(vec3(0.14, 0.62, 0.92), vec3(0.98, 0.62, 0.14), smoothstep(0.80, 0.96, meta.w));
    }
    if (isUnderburned > 0.5) {
      base = mix(vec3(0.12, 0.38, 0.82), vec3(0.32, 0.72, 0.98), meta.y);
    }
    return base;
  }
  if (r < 1.5) {
    // Belite C2S: warm amber-gold with twin lamellae bands (meta.w)
    float striation = 0.55 + 0.45 * sin(meta.w * 24.0);
    vec3 darkAmber = vec3(0.72, 0.28, 0.04);
    vec3 brightGold = isUnderburned > 0.5 ? vec3(1.08, 0.74, 0.14) : vec3(1.04, 0.66, 0.10);
    return mix(darkAmber, brightGold, striation * (0.45 + 0.55 * meta.y));
  }
  if (r < 2.5) {
    // Aluminate C3A: royal violet / magenta interstitial (vivid when prismatic)
    return mix(vec3(0.42, 0.10, 0.86), vec3(0.92, 0.34, 1.04), clamp(meta.w * 0.65 + meta.y * 0.35, 0.0, 1.0));
  }
  if (r < 3.5) {
    // Ferrite C4AF: metallic silver-slate blue
    return mix(vec3(0.48, 0.58, 0.72), vec3(0.84, 0.92, 1.02), meta.y);
  }
  if (r < 4.5) {
    // Free CaO (hot red) vs Periclase MgO (pale rose, meta.z > 0.65); both sit under the red f-CaO & MgO chip
    if (meta.z > 0.65) {
      return mix(vec3(0.98, 0.52, 0.56), vec3(1.06, 0.76, 0.76), meta.y);
    }
    return mix(vec3(0.94, 0.22, 0.08), vec3(1.12, 0.52, 0.12), meta.y);
  }
  // Open pores & trace paths
  return mix(vec3(0.08, 0.58, 0.52), vec3(0.20, 0.86, 0.78), meta.y);
}

vec3 hydrationColor3D(int shape, vec4 meta) {
  float r = meta.x;
  float isScm = shape == 4 ? 1.0 : 0.0;
  if (r < 0.5) {
    // Unreacted clinker core: amber (chip #f59e0b), dimmer in blended SCM pastes
    vec3 c = mix(vec3(0.76, 0.42, 0.08), vec3(1.02, 0.72, 0.22), meta.y);
    return mix(c, c * 0.82, isScm);
  }
  if (r < 1.5) {
    // C-S-H gel: teal (chip #14b8a6)
    return mix(vec3(0.05, 0.56, 0.50), vec3(0.16, 0.86, 0.78), meta.y);
  }
  if (r < 2.5) {
    // Ettringite AFt: light sky blue (chip #7dd3fc)
    return mix(vec3(0.36, 0.76, 1.00), vec3(0.62, 0.90, 1.06), meta.y);
  }
  if (r < 3.5) {
    // Portlandite: light yellow plates (chip #fde047), fewer in SCM pastes
    vec3 c = mix(vec3(0.92, 0.80, 0.20), vec3(1.08, 0.96, 0.42), meta.y);
    return mix(c, c * 0.86, isScm);
  }
  if (r < 4.5) {
    // SCM / sulfate (purple chip #c084fc). In SCM pastes fly ash = orange, slag = purple, calcined clay = green.
    if (isScm > 0.5) {
      if (meta.z < 0.35) return mix(vec3(0.88, 0.42, 0.14), vec3(1.08, 0.70, 0.26), meta.y); // Fly-ash
      if (meta.z < 0.70) return mix(vec3(0.62, 0.34, 0.92), vec3(0.82, 0.56, 1.02), meta.y); // Slag
      return mix(vec3(0.18, 0.82, 0.46), vec3(0.58, 1.06, 0.74), meta.y); // Calcined clay
    }
    return mix(vec3(0.62, 0.34, 0.92), vec3(0.82, 0.56, 1.02), meta.y);
  }
  // Capillary pores: blue (chip #3b82f6)
  return mix(vec3(0.12, 0.36, 0.88), vec3(0.30, 0.60, 1.04), meta.y);
}

vec3 onoMicroscopeColor(int shape, vec4 meta, vec3 flow) {
  float r = meta.x;
  if (shape <= 2) {
    if (r < 0.5) {
      // HF-vapor / Nital etched Alite: tan to steel-blue depending on crystallographic orientation
      float orient = clamp(abs(flow.y) * 0.7 + abs(flow.x) * 0.3, 0.0, 1.0);
      return mix(vec3(0.36, 0.52, 0.68), vec3(0.68, 0.56, 0.40), orient);
    }
    if (r < 1.5) {
      // Belite: amber-brown with razor-sharp twin lamellae striations
      float striation = 0.72 + 0.36 * sin(meta.w * 28.0);
      return vec3(0.64, 0.44, 0.22) * striation;
    }
    if (r < 2.5) return vec3(0.32, 0.30, 0.34); // C3A medium-dark grey
    if (r < 3.5) return vec3(0.88, 0.90, 0.94); // C4AF bright high-reflectance white
    if (r < 4.5) {
      return meta.z > 0.65
        ? vec3(0.76, 0.68, 0.72)  // Periclase pale pink-grey relief
        : vec3(0.85, 0.52, 0.28); // Free CaO etched iridescent amber
    }
    return vec3(0.06, 0.07, 0.10); // Dark resin-filled pores
  }

  // Polished section backscattered / optical palette for hydrated & SCM pastes
  if (r < 0.5) return vec3(0.72, 0.64, 0.52);
  if (r < 1.5) return vec3(0.40, 0.54, 0.62);
  if (r < 2.5) return vec3(0.78, 0.90, 0.96);
  if (r < 3.5) return vec3(0.86, 0.80, 0.60);
  if (r < 4.5) return vec3(0.76, 0.48, 0.28);
  return vec3(0.06, 0.07, 0.10);
}

// Raw-material specimens: colours come straight from the same per-phase palette the legend chips use.
vec3 paletteShade(vec3 base, vec4 meta) {
  return base * mix(0.82, 1.12, meta.y);
}
vec3 paletteColor(bool target, vec4 meta) {
  int i = int(clamp(floor(meta.x + 0.5), 0.0, 5.0));
  return paletteShade(target ? uPalTgt[i] : uPalCur[i], meta);
}

vec3 shapeColor(int shape, vec4 meta, vec3 p, vec3 flow) {
  vec3 vol = shape <= 2 ? clinkerColor3D(shape, meta, p, flow) : hydrationColor3D(shape, meta);
  if (shape <= 2 && uReducingTint > 0.001 && meta.x < 3.5) {
    // Kiln CO reducing atmosphere -> warm brown-ochre Fe2+ core shift
    vec3 brownCore = vec3(0.78, 0.48, 0.22);
    vol = mix(vol, brownCore, uReducingTint * 0.62 * (1.0 - smoothstep(10.0, 21.0, length(p))));
  }
  vec3 ono = onoMicroscopeColor(shape, meta, flow);
  return mix(vol, ono, uMicroscopeMode);
}

float shapeAlpha(int shape, vec4 meta) {
  float r = meta.x;
  if (shape <= 2) {
    if (r < 0.5) return 0.66;
    if (r < 1.5) return 0.68;
    if (r < 2.5) return 0.54;
    if (r < 3.5) return 0.56;
    if (r < 4.5) return 0.78;
    return 0.34;
  }
  if (r < 0.5) return 0.68;
  if (r < 1.5) return 0.44;
  if (r < 2.5) return 0.68;
  if (r < 3.5) return 0.72;
  if (r < 4.5) return 0.66;
  return 0.42;
}

float shapeEnergy(int shape, vec4 meta) {
  float r = meta.x;
  if (shape <= 2) {
    if (r < 0.5) {
      float rim = smoothstep(0.80, 0.96, meta.w);
      return 0.10 + rim * (shape == 1 ? 0.62 : 0.14);
    }
    if (r < 1.5) return 0.14 + (shape == 2 ? 0.16 : 0.06) * sin(meta.w * 20.0) * 0.5 + 0.05;
    if (r < 2.5) return 0.16 + meta.w * 0.30;
    if (r < 3.5) return 0.11;
    if (r < 4.5) {
      float pulse = 0.5 + 0.5 * sin(uTime * 1.9 + meta.z * TAU);
      return meta.z < 0.65 ? (0.48 + pulse * 0.46) : 0.24;
    }
    return 0.09;
  }

  if (r < 0.5) return 0.12;
  if (r < 1.5) return 0.16 + 0.10 * pulseBand(meta.y, fract(uTime * 0.08), 0.18);
  if (r < 2.5) return 0.26 + 0.36 * pulseBand(meta.y, fract(uTime * 0.14), 0.16);
  if (r < 3.5) return shape == 4 ? 0.10 : 0.24;
  if (r < 4.5) return shape == 4 ? 0.32 : 0.18;
  return 0.42 * pulseBand(meta.y, fract(uTime * 0.16 + meta.z * 0.37), 0.14);
}

float shapeSize(int shape, vec4 meta) {
  float r = meta.x;
  if (shape <= 2) {
    if (r < 0.5) return 2.15;
    if (r < 1.5) return 2.10;
    if (r < 2.5) return 1.85;
    if (r < 3.5) return 1.85;
    if (r < 4.5) return 2.40;
    return 1.70;
  }
  if (r < 0.5) return 2.15;
  if (r < 1.5) return 1.85;
  if (r < 2.5) return 1.95;
  if (r < 3.5) return 2.25;
  if (r < 4.5) return 2.10;
  return 2.00;
}

vec3 explodeOffset(vec3 p, float region, float explodeAmount) {
  if (explodeAmount <= 0.001) return vec3(0.0);
  vec3 radDir = normalize(p + vec3(0.001, 0.002, 0.001));
  float ring = region;
  // Separate distinct mineral phases outward & vertically by phase layer
  float radialDist = (ring - 1.2) * 3.4;
  float axialY = (2.5 - ring) * 2.2;
  return (radDir * radialDist + vec3(0.0, axialY, 0.0)) * explodeAmount;
}

vec3 cubicPath(vec3 a, vec3 b, vec3 c, vec3 d, float t) {
  float it = 1.0 - t;
  return it * it * it * a +
    3.0 * it * it * t * b +
    3.0 * it * t * t * c +
    t * t * t * d;
}

vec3 fluidField(vec3 p, float seed) {
  vec3 broad = vec3(
    sin(p.y * 0.092 + seed),
    sin(p.z * 0.078 + seed * 1.37),
    sin(p.x * 0.086 - seed * 0.73)
  );
  vec3 axis = normalize(vec3(0.28 + 0.12 * sin(seed), 1.0, 0.18 + 0.10 * cos(seed)));
  vec3 vortex = cross(axis, normalize(p + vec3(0.001)));
  return normalize(broad * 0.58 + vortex * 0.92 + vec3(0.001));
}

void main() {
  vec3 pA = position;
  vec3 pB = aPositionB;
  vec4 metaA = aMetaA;
  vec4 metaB = aMetaB;
  vec3 flowA = normalize(aFlowA + vec3(0.0001));
  vec3 flowB = normalize(aFlowB + vec3(0.0001));
  vec3 normalA = normalize(aNormalA + vec3(0.0001));
  vec3 normalB = normalize(aNormalB + vec3(0.0001));

  pA = animateMineral(uCurrentShape, pA, metaA, flowA, normalA);
  pB = animateMineral(uTargetShape, pB, metaB, flowB, normalB);

  float roleA = shapeRole(uCurrentShape, metaA);
  float roleB = shapeRole(uTargetShape, metaB);

  float morph = saturate(uMorphProgress);
  float familySeed = hash11(metaA.x * 3.17 + metaB.x * 7.31 + roleA * 11.0);
  float releaseStart = 0.02 + roleA * 0.015 + familySeed * 0.025;
  float captureEnd = 0.58 + roleB * 0.06 + familySeed * 0.02;
  float flight = smoother(saturate((morph - releaseStart) / max(0.2, captureEnd - releaseStart)));
  float transition = sin(morph * PI);

  float classA = shapeClass(uCurrentShape, metaA);
  float classB = shapeClass(uTargetShape, metaB);
  float sourceFibre = step(0.5, classA) * (1.0 - step(1.5, classA));
  float targetFibre = step(0.5, classB) * (1.0 - step(1.5, classB));

  vec3 releaseDirection = normalize(mix(normalA, flowA, sourceFibre) + vec3(0.0001));
  vec3 captureDirection = normalize(mix(normalB, flowB, targetFibre) + vec3(0.0001));
  vec3 middle = mix(pA, pB, 0.5);
  vec3 fieldA = fluidField(middle * 0.42, familySeed * TAU);
  vec3 fieldB = fluidField(middle.zxy * 0.36, familySeed * TAU + 1.73).yzx;
  float semanticCoherence = 1.0 - min(abs(roleA - roleB) / 5.0, 1.0);

  vec3 controlA = pA + releaseDirection * (1.1 + roleA * 0.1) + fieldA * (1.7 + semanticCoherence * 0.8);
  vec3 controlB = pB - captureDirection * (1.0 + (5.0 - roleB) * 0.08) + fieldB * (1.5 + semanticCoherence * 0.7);
  vec3 p = morph < 0.0001
    ? pA
    : cubicPath(pA, controlA, controlB, pB, flight) + (fieldA * sin(flight * PI) + fieldB * sin(flight * TAU) * 0.35) * transition * 1.45;

  // Phase Explosion displacement (separates mineral regions cleanly)
  float activeRegion = mix(metaA.x, metaB.x, flight);
  p += explodeOffset(p, activeRegion, uExplode);

  // Subtle thermal micro-tremor
  vec3 particleRandom = vec3(
    hash31(position * 0.37 + vec3(1.3, 0.0, 0.0)),
    hash31(position * 0.41 + vec3(0.0, 7.1, 0.0)),
    hash31(position * 0.43 + vec3(0.0, 0.0, 13.7))
  );
  float microTime = uTime * 0.32;
  vec3 micro = vec3(
    sin(microTime + particleRandom.x * TAU),
    sin(microTime * 0.83 + particleRandom.y * TAU),
    sin(microTime * 0.71 + particleRandom.z * TAU)
  );
  p += micro * (0.007 + 0.005 * (1.0 - uMicroscopeMode));

  // Subtle pointer parallax
  float verticalLever = saturate((p.y + 24.0) / 48.0) - 0.5;
  p.x += uInteraction.x * verticalLever * 0.08 * (1.0 - uMicroscopeMode);
  p.z -= uInteraction.y * verticalLever * 0.06 * (1.0 - uMicroscopeMode);

  // Slice distance in local space for 2D Ono Reflected Light Microscope mode
  vSliceDist = abs(p.z - uSliceZ);

  vec3 colorA = uPalCurOn > 0.5 ? mix(paletteColor(false, metaA), vec3(dot(paletteColor(false, metaA), vec3(0.33))), uMicroscopeMode * 0.55) : shapeColor(uCurrentShape, metaA, pA, flowA);
  vec3 colorB = uPalTgtOn > 0.5 ? mix(paletteColor(true, metaB), vec3(dot(paletteColor(true, metaB), vec3(0.33))), uMicroscopeMode * 0.55) : shapeColor(uTargetShape, metaB, pB, flowB);
  vColor = mix(colorA, colorB, flight);

  float alphaA = shapeAlpha(uCurrentShape, metaA);
  float alphaB = shapeAlpha(uTargetShape, metaB);
  vAlpha = mix(alphaA, alphaB, flight) * (1.0 - transition * 0.12);
  vAlpha = mix(vAlpha, 0.92, uMicroscopeMode);

  float energyA = shapeEnergy(uCurrentShape, metaA);
  float energyB = shapeEnergy(uTargetShape, metaB);
  float glowTransfer = smoother(saturate((flight - 0.16) / 0.70));
  vEnergy = morph < 0.0001 ? energyA : mix(energyA, energyB, glowTransfer) * (1.0 - transition * 0.24);

  // Phase Isolation filter
  if (uIsolateRegion > -0.5) {
    float matchA = 1.0 - step(0.45, abs(metaA.x - uIsolateRegion));
    float matchB = 1.0 - step(0.45, abs(metaB.x - uIsolateRegion));
    float match = mix(matchA, matchB, flight);
    vAlpha *= mix(0.09, 1.15, match);
    vEnergy *= mix(0.05, 1.18, match);
  }

  vClass = mix(classA, classB, step(0.54, flight));

  float sizeA = shapeSize(uCurrentShape, metaA);
  float sizeB = shapeSize(uTargetShape, metaB);
  vPointSize = mix(sizeA, sizeB, flight) * (0.95 + particleRandom.z * 0.10);
  vPointSize *= mix(1.0 + vEnergy * 0.08, 1.32, uMicroscopeMode);

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  vec3 orientationNormal = normalize(mix(normalA, normalB, flight) + vec3(0.0001));
  vec3 orientationFlow = normalize(mix(flowA, flowB, flight) + vec3(0.0001));
  vNormalVS = normalize(normalMatrix * orientationNormal);
  vec2 tangentProjected = (modelViewMatrix * vec4(orientationFlow, 0.0)).xy;
  vTangentVS = length(tangentProjected) > 0.0001 ? normalize(tangentProjected) : vec2(1.0, 0.0);

  gl_Position = projectionMatrix * mvPosition;
  vDepth = -mvPosition.z;
  gl_PointSize = clamp(vPointSize * uPointScale * uPixelRatio * (58.0 / max(vDepth, 1.0)), 0.75, 8.0 * uPixelRatio);
}
`;

export const baseFragmentShader = /* glsl */ `
uniform float uMicroscopeMode;

varying vec3 vColor;
varying vec3 vNormalVS;
varying vec2 vTangentVS;
varying float vAlpha;
varying float vEnergy;
varying float vDepth;
varying float vPointSize;
varying float vClass;
varying float vSliceDist;

void main() {
  if (uMicroscopeMode > 0.5 && vSliceDist > 2.35) discard;

  vec2 uv = gl_PointCoord - vec2(0.5);
  vec2 tangent = normalize(vTangentVS + vec2(0.0001, 0.0));
  vec2 perpendicular = vec2(-tangent.y, tangent.x);
  vec2 aligned = vec2(dot(uv, tangent), dot(uv, perpendicular));

  float alphaShape = 0.0;
  float core = 0.0;
  float edgeResponse = 0.0;

  if (vClass < 0.5) {
    float d = length(uv);
    if (d > 0.5) discard;
    alphaShape = smoothstep(0.50, 0.16, d);
    core = smoothstep(0.20, 0.0, d);
    edgeResponse = smoothstep(0.50, 0.31, d) - smoothstep(0.31, 0.18, d);
  } else if (vClass < 1.5) {
    float d = length(vec2(aligned.x, aligned.y * 2.2));
    if (d > 0.5) discard;
    alphaShape = smoothstep(0.50, 0.12, d);
    core = smoothstep(0.18, 0.0, d);
    edgeResponse = smoothstep(0.48, 0.27, d) - smoothstep(0.27, 0.13, d);
  } else if (vClass < 2.5) {
    float d = length(uv);
    float tail = smoothstep(0.50, 0.08, length(vec2((aligned.x + 0.12) * 0.82, aligned.y * 2.35)));
    float head = smoothstep(0.31, 0.0, d);
    alphaShape = max(head, tail * 0.46);
    core = smoothstep(0.13, 0.0, d);
    if (alphaShape < 0.015) discard;
  } else {
    // Polyhedral facet crystal point
    float d = max(abs(aligned.x) * 1.15, abs(aligned.y) * 1.05);
    if (d > 0.5) discard;
    alphaShape = smoothstep(0.50, 0.12, d);
    core = smoothstep(0.24, 0.0, d);
    edgeResponse = smoothstep(0.50, 0.32, d) - smoothstep(0.32, 0.14, d);
  }

  vec3 n = normalize(vNormalVS + vec3(0.0001));
  vec3 keyLight = normalize(vec3(-0.42, 0.64, 0.88));
  vec3 backLight = normalize(vec3(0.55, -0.18, -0.82));
  float directional = max(dot(n, keyLight), 0.0);
  float transmission = max(dot(-n, backLight), 0.0);
  float fresnel = pow(1.0 - abs(n.z), 2.2);
  float depthFade = smoothstep(172.0, 40.0, vDepth);

  float luma = dot(vColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 saturated = mix(vec3(luma), vColor, mix(1.30, 1.06, uMicroscopeMode));
  float lighting3D = 0.78 + directional * 0.32 + transmission * 0.14 + fresnel * 0.18;
  float lightingOno = 0.92 + directional * 0.16;
  float lighting = mix(lighting3D, lightingOno, uMicroscopeMode);

  vec3 color = saturated * lighting;
  color += saturated * edgeResponse * (0.11 + fresnel * 0.16) * (1.0 - uMicroscopeMode * 0.55);
  color *= 1.0 + core * 0.18 + min(vEnergy, 0.78) * 0.20 * (1.0 - uMicroscopeMode * 0.65);

  float sliceFalloff = mix(1.0, 1.0 - smoothstep(1.6, 2.35, vSliceDist), step(0.5, uMicroscopeMode));
  float alpha = alphaShape * vAlpha * depthFade * sliceFalloff * (0.90 + core * 0.10);
  gl_FragColor = vec4(color, alpha);
}
`;

export const glowFragmentShader = /* glsl */ `
uniform float uMicroscopeMode;

varying vec3 vColor;
varying vec3 vNormalVS;
varying vec2 vTangentVS;
varying float vAlpha;
varying float vEnergy;
varying float vDepth;
varying float vPointSize;
varying float vClass;
varying float vSliceDist;

void main() {
  if (uMicroscopeMode > 0.5 && vSliceDist > 2.35) discard;
  if (vEnergy < 0.105 || vAlpha < 0.15) discard;

  vec2 uv = gl_PointCoord - vec2(0.5);
  vec2 tangent = normalize(vTangentVS + vec2(0.0001, 0.0));
  vec2 perpendicular = vec2(-tangent.y, tangent.x);
  vec2 aligned = vec2(dot(uv, tangent), dot(uv, perpendicular));

  float d = vClass > 1.5 && vClass < 2.5
    ? length(vec2((aligned.x + 0.07) * 0.78, aligned.y * 1.62))
    : length(uv);
  if (d > 0.5) discard;

  float halo = smoothstep(0.50, 0.045, d);
  float core = smoothstep(0.17, 0.0, d);
  float depthFade = smoothstep(172.0, 40.0, vDepth);
  float energy = clamp(vEnergy, 0.0, 1.18);
  float shapedEnergy = energy / (0.48 + energy) * 1.18;

  float luma = dot(vColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 saturated = mix(vec3(luma), vColor, 1.38);
  vec3 color = saturated * (1.06 + core * 0.52) * shapedEnergy * (1.0 - uMicroscopeMode * 0.84);
  float alpha = halo * depthFade * shapedEnergy * (0.09 + core * 0.30) * (1.0 - uMicroscopeMode * 0.86);

  gl_FragColor = vec4(color, alpha);
}
`;
