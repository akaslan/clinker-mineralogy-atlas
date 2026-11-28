/**
 * Procedural 3D Microstructure Generators for Clinker, Hydration, and Low-Carbon SCM Matrices.
 * Pure JS (no Three.js import) so geometry builders run identically in WebGL browsers and Node tests.
 */

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export function mulberry32(seed) {
  let s = seed >>> 0;
  return function random() {
    let t = (s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function normalize3(x, y, z) {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}

export function cross3(ax, ay, az, bx, by, bz) {
  return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
}

export function randomDirection(rng) {
  const u = rng();
  const v = rng();
  const z = 1 - 2 * u;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  const a = v * Math.PI * 2;
  return [r * Math.cos(a), z, r * Math.sin(a)];
}

function makeBasis(axis, rng) {
  const w = normalize3(axis[0], axis[1], axis[2]);
  const ref = Math.abs(w[1]) < 0.88 ? [0, 1, 0] : [1, 0, 0];
  let u = cross3(w[0], w[1], w[2], ref[0], ref[1], ref[2]);
  u = normalize3(u[0], u[1], u[2]);
  const v = normalize3(...cross3(w[0], w[1], w[2], u[0], u[1], u[2]));
  if (rng) {
    const rot = rng() * Math.PI * 2;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    const u2 = [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s];
    const v2 = [-u[0] * s + v[0] * c, -u[1] * s + v[1] * c, -u[2] * s + v[2] * c];
    return { u: u2, v: v2, w };
  }
  return { u, v, w };
}

export function makeShapeData(count) {
  return {
    position: new Float32Array(count * 3),
    meta: new Float32Array(count * 4),
    flow: new Float32Array(count * 3),
    normal: new Float32Array(count * 3),
    hierarchy: new Float32Array(count * 4),
    role: new Float32Array(count)
  };
}

function writePoint(data, index, p, region, t, phase, extra, flow, normal = flow) {
  const p3 = index * 3;
  const p4 = index * 4;
  data.position[p3] = Number.isFinite(p[0]) ? p[0] : 0;
  data.position[p3 + 1] = Number.isFinite(p[1]) ? p[1] : 0;
  data.position[p3 + 2] = Number.isFinite(p[2]) ? p[2] : 0;

  data.meta[p4] = region;
  data.meta[p4 + 1] = t;
  data.meta[p4 + 2] = phase;
  data.meta[p4 + 3] = extra;

  data.flow[p3] = flow[0];
  data.flow[p3 + 1] = flow[1];
  data.flow[p3 + 2] = flow[2];

  data.normal[p3] = normal[0];
  data.normal[p3 + 1] = normal[1];
  data.normal[p3 + 2] = normal[2];
}

function normalizeShape(data, targetExtent = 21.8) {
  const p = data.position;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const maxExtent = Math.max(
    Math.max(Math.abs(minX - cx), Math.abs(maxX - cx)),
    Math.max(Math.abs(minY - cy), Math.abs(maxY - cy)),
    Math.max(Math.abs(minZ - cz), Math.abs(maxZ - cz))
  );
  const scale = targetExtent / Math.max(maxExtent, 0.001);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (p[i] - cx) * scale;
    p[i + 1] = (p[i + 1] - cy) * scale;
    p[i + 2] = (p[i + 2] - cz) * scale;
  }
  return data;
}

function decorateAndSort(data, roleMap) {
  const count = data.role.length;
  for (let i = 0; i < count; i++) {
    const p4 = i * 4;
    const region = Math.round(data.meta[p4]);
    const role = roleMap[region] ?? 3;
    data.role[i] = role;
    data.hierarchy[p4] = region;
    data.hierarchy[p4 + 1] = -1;
    data.hierarchy[p4 + 2] = region % 3;
    data.hierarchy[p4 + 3] = role + 0.05;
  }
  return semanticSpatialSort(data);
}

function spreadBits10(value) {
  let x = value & 1023;
  x = (x | (x << 16)) & 0x030000ff;
  x = (x | (x << 8)) & 0x0300f00f;
  x = (x | (x << 4)) & 0x030c30c3;
  x = (x | (x << 2)) & 0x09249249;
  return x;
}

function mortonKey(x, y, z) {
  const qx = Math.max(0, Math.min(1023, Math.round((x + 24) * (1023 / 48))));
  const qy = Math.max(0, Math.min(1023, Math.round((y + 24) * (1023 / 48))));
  const qz = Math.max(0, Math.min(1023, Math.round((z + 24) * (1023 / 48))));
  return (spreadBits10(qx) | (spreadBits10(qy) << 1) | (spreadBits10(qz) << 2)) >>> 0;
}

export function semanticSpatialSort(data) {
  const count = data.role.length;
  const order = new Array(count);
  const keys = new Uint32Array(count);
  for (let i = 0; i < count; i++) {
    const p3 = i * 3;
    order[i] = i;
    keys[i] = mortonKey(data.position[p3], data.position[p3 + 1], data.position[p3 + 2]);
  }
  order.sort((a, b) => data.role[a] - data.role[b] || keys[a] - keys[b] || a - b);

  const reorder = (source, stride) => {
    const target = new source.constructor(source.length);
    for (let i = 0; i < count; i++) {
      const from = order[i] * stride;
      const to = i * stride;
      for (let c = 0; c < stride; c++) target[to + c] = source[from + c];
    }
    return target;
  };

  data.position = reorder(data.position, 3);
  data.meta = reorder(data.meta, 4);
  data.flow = reorder(data.flow, 3);
  data.normal = reorder(data.normal, 3);
  data.hierarchy = reorder(data.hierarchy, 4);
  data.role = reorder(data.role, 1);
  return data;
}

/**
 * Samples a point inside/on a pseudo-hexagonal crystal prism (Alite or Portlandite plate).
 */
function sampleHexagonalCrystal(crystal, rng, { basalBias = 0.2, edgeBias = 0.72 } = {}) {
  const { center, u, v, w, radius, halfHeight } = crystal;
  const sector = Math.PI / 3;
  const theta = rng() * Math.PI * 2;
  const sectorIdx = Math.floor(theta / sector);
  const localTheta = theta - sectorIdx * sector - Math.PI / 6;
  const hexBound = Math.cos(Math.PI / 6) / Math.max(0.5, Math.cos(localTheta));

  const onCap = rng() < basalBias;
  let rNorm;
  let hNorm;
  let localN;

  if (onCap) {
    rNorm = Math.sqrt(rng()) * 0.98;
    const sign = rng() < 0.5 ? 1 : -1;
    hNorm = sign * (0.94 + 0.06 * rng());
    localN = [0, 0, sign];
  } else {
    const isShell = rng() < edgeBias;
    rNorm = isShell ? 0.90 + 0.10 * rng() : 0.25 + 0.65 * Math.sqrt(rng());
    hNorm = (rng() * 2 - 1) * 0.96;
    const faceAngle = sectorIdx * sector + Math.PI / 6;
    localN = [Math.cos(faceAngle), Math.sin(faceAngle), 0];
  }

  const lx = Math.cos(theta) * hexBound * rNorm * radius;
  const ly = Math.sin(theta) * hexBound * rNorm * radius;
  const lz = hNorm * halfHeight;

  const p = [
    center[0] + u[0] * lx + v[0] * ly + w[0] * lz,
    center[1] + u[1] * lx + v[1] * ly + w[1] * lz,
    center[2] + u[2] * lx + v[2] * ly + w[2] * lz
  ];

  const worldN = normalize3(
    u[0] * localN[0] + v[0] * localN[1] + w[0] * localN[2],
    u[1] * localN[0] + v[1] * localN[1] + w[1] * localN[2],
    u[2] * localN[0] + v[2] * localN[1] + w[2] * localN[2]
  );

  return { p, worldN, rNorm, hNorm };
}

/**
 * Samples non-overlapping grain centers inside an irregular clinker nodule envelope.
 */
function packGrains(rng, countTarget, radiusRange, existing, maxWorldR = 16.5, clusterCenters = null, clusterProb = 0) {
  const packed = [];
  let attempts = 0;
  const maxAttempts = countTarget * 45;
  while (packed.length < countTarget && attempts < maxAttempts) {
    attempts++;
    const r = lerp(radiusRange[0], radiusRange[1], rng());
    let candidate;
    if (clusterCenters && clusterCenters.length > 0 && rng() < clusterProb) {
      const anchor = clusterCenters[Math.floor(rng() * clusterCenters.length)];
      const d = randomDirection(rng);
      const dist = r * 1.15 + rng() * (radiusRange[1] * 2.4);
      candidate = [anchor[0] + d[0] * dist, anchor[1] + d[1] * dist, anchor[2] + d[2] * dist];
    } else {
      const d = randomDirection(rng);
      const radial = Math.pow(rng(), 0.42) * (maxWorldR - r * 0.6);
      candidate = [d[0] * radial, d[1] * radial * 0.88, d[2] * radial * 0.94];
    }

    if (Math.hypot(candidate[0], candidate[1], candidate[2]) > maxWorldR) continue;

    let overlaps = false;
    const all = existing.concat(packed);
    for (let k = 0; k < all.length; k++) {
      const other = all[k];
      const dx = candidate[0] - other.center[0];
      const dy = candidate[1] - other.center[1];
      const dz = candidate[2] - other.center[2];
      const minDist = (r + other.radius) * 0.84;
      if (dx * dx + dy * dy + dz * dz < minDist * minDist) {
        overlaps = true;
        break;
      }
    }
    if (!overlaps) {
      const basis = makeBasis(randomDirection(rng), rng);
      packed.push({
        center: candidate,
        radius: r,
        halfHeight: r * lerp(0.55, 0.92, rng()),
        ...basis
      });
    }
  }
  if (packed.length === 0) {
    const basis = makeBasis([0, 1, 0], rng);
    packed.push({ center: [0, 0, 0], radius: radiusRange[0], halfHeight: radiusRange[0] * 0.7, ...basis });
  }
  return packed;
}

/**
 * 1. Clinker Mineralogy Builder (Specimens 0, 1, 2 + Custom Simulator Clinker)
 * Regions:
 * 0 = Alite (C3S) pseudo-hexagonal crystals
 * 1 = Belite (C2S) rounded twin-striated grains
 * 2 = Aluminate (C3A) interstitial matrix / prismatic laths
 * 3 = Ferrite (C4AF) dendritic interstitial matrix
 * 4 = Free CaO globules + Periclase MgO micro-octahedra
 * 5 = Pores & thermal traces
 */
export function buildClinkerSpecimen(count, seed, params = {}) {
  const rng = mulberry32(seed);
  const data = makeShapeData(count);

  const c3sPct = clamp(Number(params.c3s ?? 59), 20, 76);
  const c2sPct = clamp(Number(params.c2s ?? 17), 4, 48);
  const c3aPct = clamp(Number(params.c3a ?? 8.5), 1, 18);
  const c4afPct = clamp(Number(params.c4af ?? 9.5), 1, 18);
  const freeCaOPct = clamp(Number(params.freeCaO ?? 0.9), 0.2, 7.0);
  const aliteSizeUm = clamp(Number(params.aliteSizeUm ?? 25), 14, 72);
  const beliteClusterIndex = clamp(Number(params.beliteClusterIndex ?? 0.15), 0, 1);
  const beliteRaggedRimIndex = clamp(Number(params.beliteRaggedRimIndex ?? 0.15), 0, 1);
  const c3aPrismaticIndex = clamp(Number(params.c3aPrismaticIndex ?? 0.20), 0, 1);
  const porosityPct = clamp(Number(params.porosityPct ?? 17), 7, 30);
  const reducing = clamp(Number(params.reducingLevel ?? 0), 0, 1);
  const liquidPct = clamp(Number(params.liquid1450 ?? 24), 14, 36);
  // Fazla sıvı faz (>~24 %): arafaz (C3A/C4AF) alitleri daha kalın bir matris olarak sarar
  const liquidNorm = clamp((liquidPct - 24) / 8, 0, 1);

  // Particle budgets with safe minimum floors so every phase & callout renders clearly
  const weights = [
    Math.max(0.28, c3sPct / 100),
    Math.max(0.14, c2sPct / 100),
    Math.max(0.08, c3aPct / 100),
    Math.max(0.08, c4afPct / 100),
    Math.max(0.045, (freeCaOPct * 1.4 + 2.0) / 100),
    Math.max(0.06, porosityPct / 260)
  ];
  const wSum = weights.reduce((a, b) => a + b, 0);
  const fracs = weights.map(w => w / wSum);

  const ends = [];
  let acc = 0;
  for (let r = 0; r < 6; r++) {
    acc += fracs[r];
    ends.push(r === 5 ? count : Math.floor(count * acc));
  }

  // Crystal sizes driven directly by Ono Alite size (24 um vs 58 um)
  const sizeNorm = clamp((aliteSizeUm - 18) / 46, 0, 1);
  const aliteCount = Math.round(lerp(46, 15, sizeNorm) * clamp(c3sPct / 60, 0.55, 1.2));
  const aliteRadRange = [lerp(2.05, 3.85, sizeNorm), lerp(2.85, 5.15, sizeNorm)];
  const aliteGrains = packGrains(rng, aliteCount, aliteRadRange, [], 15.8);

  const beliteClusters =
    beliteClusterIndex > 0.35
      ? [[-9.5, 4.5, 2.5], [8.8, -5.8, -2.2], [-2.5, -9.2, 4.0], [5.2, 8.0, -3.5]]
      : null;
  // Belit tane sayısı C2S oranını izler (düşük ısılı / belitçe zengin klinkerde belit baskın görünür)
  const beliteCount = Math.round(lerp(26, 20, sizeNorm * 0.5) * clamp(c2sPct / 18, 0.8, 1.9));
  const beliteGrains = packGrains(
    rng,
    beliteCount,
    [1.65, 2.55],
    aliteGrains,
    16.2,
    beliteClusters,
    beliteClusterIndex > 0.35 ? 0.85 : 0.0
  );

  const allMajorGrains = aliteGrains.concat(beliteGrains);

  // Free CaO pockets (nested when rawMealCoarseness / beliteClusterIndex high)
  const fcaoNests = [[-11.2, -3.2, 4.2], [9.5, 5.2, -3.8], [1.5, -10.4, -4.6]];
  const fcaoGrains = packGrains(
    rng,
    14,
    [0.62, 1.05],
    allMajorGrains,
    16.5,
    beliteClusterIndex > 0.45 ? fcaoNests : null,
    beliteClusterIndex > 0.45 ? 0.78 : 0.0
  );

  // Pore centers
  const poreCount = Math.round(lerp(7, 16, clamp((porosityPct - 8) / 20, 0, 1)));
  const poreCenters = [];
  for (let k = 0; k < poreCount; k++) {
    const d = randomDirection(rng);
    const rr = (0.35 + 0.60 * rng()) * 14.5;
    poreCenters.push({
      center: [d[0] * rr, d[1] * rr * 0.88, d[2] * rr * 0.92],
      radius: lerp(1.35, 2.65, clamp((porosityPct - 8) / 20, 0, 1))
    });
  }

  let i = 0;

  // Region 0: Alite (C3S) pseudo-hexagonal crystals
  for (; i < ends[0]; i++) {
    const g = aliteGrains[Math.floor(rng() * aliteGrains.length)];
    const sample = sampleHexagonalCrystal(g, rng, { basalBias: 0.24, edgeBias: 0.72 });
    // Yavaş soğuma veya indirgen atmosferde alit kenarı bozunur (C3S → C2S + CaO)
    const rimDecay = Math.max(beliteRaggedRimIndex > 0.38 ? beliteRaggedRimIndex : 0, reducing > 0.3 ? reducing : 0);
    const isResorbedRim = sample.rNorm > 0.88 && rng() < rimDecay;
    const jitter = isResorbedRim ? (0.28 + 0.2 * reducing) * (rng() - 0.5) : 0;
    const p = [
      sample.p[0] + sample.worldN[0] * jitter,
      sample.p[1] + sample.worldN[1] * jitter,
      sample.p[2] + sample.worldN[2] * jitter
    ];
    const t = clamp((sample.hNorm + 1) * 0.5, 0, 1);
    const extra = isResorbedRim ? 0.92 : sample.rNorm * 0.75;
    writePoint(data, i, p, 0, t, rng(), extra, g.w, sample.worldN);
  }

  // Region 1: Belite (C2S) rounded ovoid grains with dual intersecting twin lamellae
  for (; i < ends[1]; i++) {
    const g = beliteGrains[Math.floor(rng() * beliteGrains.length)];
    const d = randomDirection(rng);
    const isShell = rng() < 0.52;
    const rNorm = isShell ? 0.86 + 0.14 * rng() : 0.12 + 0.84 * Math.pow(rng(), 0.45);
    // Slight ovoid elongation + twin striation modulation
    const lx = d[0] * g.radius * 1.06 * rNorm;
    const ly = d[1] * g.radius * 0.92 * rNorm;
    const lz = d[2] * g.radius * 0.98 * rNorm;

    // Two intersecting lamellar plane coordinates for Ono twin striations
    const lamellaA = lx * 0.82 + ly * 0.57;
    const lamellaB = ly * 0.76 - lz * 0.65;
    const striation =
      0.5 +
      0.32 * Math.sin(lamellaA * (6.5 / Math.max(1.2, g.radius * 0.45))) +
      0.18 * Math.sin(lamellaB * (7.2 / Math.max(1.2, g.radius * 0.45)));

    // Ragged outer border when slow cooled
    const ragged = rNorm > 0.85 ? beliteRaggedRimIndex * 0.22 * Math.sin(d[0] * 14 + d[2] * 11) : 0;
    const p = [
      g.center[0] + g.u[0] * lx + g.v[0] * ly + g.w[0] * lz + d[0] * ragged,
      g.center[1] + g.u[1] * lx + g.v[1] * ly + g.w[1] * lz + d[1] * ragged,
      g.center[2] + g.u[2] * lx + g.v[2] * ly + g.w[2] * lz + d[2] * ragged
    ];
    const worldN = normalize3(
      g.u[0] * d[0] + g.v[0] * d[1] + g.w[0] * d[2],
      g.u[1] * d[0] + g.v[1] * d[1] + g.w[1] * d[2],
      g.u[2] * d[0] + g.v[2] * d[1] + g.w[2] * d[2]
    );
    writePoint(data, i, p, 1, rNorm, rng(), clamp(striation, 0, 1), g.u, worldN);
  }

  // Build interstitial lath seeds for C3A when prismatic index is elevated
  const lathSeeds = [];
  for (let l = 0; l < 42; l++) {
    const anchor = allMajorGrains[Math.floor(rng() * allMajorGrains.length)];
    const dir = randomDirection(rng);
    const tangent = normalize3(...cross3(dir[0], dir[1], dir[2], 0.3, 0.9, -0.2));
    const start = [
      anchor.center[0] + dir[0] * (anchor.radius * 1.05),
      anchor.center[1] + dir[1] * (anchor.radius * 1.05),
      anchor.center[2] + dir[2] * (anchor.radius * 1.05)
    ];
    lathSeeds.push({ start, dir: tangent, len: lerp(1.6, 3.8, c3aPrismaticIndex) });
  }

  // Region 2: Aluminate (C3A) interstitial phase (prismatic laths vs finely divided matrix)
  for (; i < ends[2]; i++) {
    if (rng() < 0.35 + c3aPrismaticIndex * 0.55) {
      const lath = lathSeeds[Math.floor(rng() * lathSeeds.length)];
      const t = rng();
      const spread = lerp(0.55, 0.16, c3aPrismaticIndex);
      const off = randomDirection(rng);
      const p = [
        lath.start[0] + lath.dir[0] * (t - 0.5) * lath.len + off[0] * spread,
        lath.start[1] + lath.dir[1] * (t - 0.5) * lath.len + off[1] * spread,
        lath.start[2] + lath.dir[2] * (t - 0.5) * lath.len + off[2] * spread
      ];
      writePoint(data, i, p, 2, t, rng(), c3aPrismaticIndex, lath.dir, off);
    } else {
      const host = allMajorGrains[Math.floor(rng() * allMajorGrains.length)];
      const d = randomDirection(rng);
      const shellDist = host.radius * (1.02 + (0.32 + 0.30 * liquidNorm) * rng());
      const p = [
        host.center[0] + d[0] * shellDist,
        host.center[1] + d[1] * shellDist,
        host.center[2] + d[2] * shellDist
      ];
      const flow = normalize3(-d[2], d[1] * 0.3, d[0]);
      writePoint(data, i, p, 2, rng(), rng(), c3aPrismaticIndex, flow, d);
    }
  }

  // Region 3: Ferrite (C4AF) dendritic / high-reflectance interstitial phase
  for (; i < ends[3]; i++) {
    const host = allMajorGrains[Math.floor(rng() * allMajorGrains.length)];
    const d = randomDirection(rng);
    const shellDist = host.radius * (1.01 + (0.38 + 0.30 * liquidNorm) * rng());
    const dendrite = 0.25 * Math.sin(d[0] * 8 + d[1] * 7);
    const p = [
      host.center[0] + d[0] * shellDist + dendrite,
      host.center[1] + d[1] * shellDist - dendrite * 0.6,
      host.center[2] + d[2] * shellDist + dendrite * 0.4
    ];
    const flow = normalize3(-d[1], d[0], d[2] * 0.4);
    writePoint(data, i, p, 3, rng(), rng(), 0.5, flow, d);
  }

  // Region 4: Free CaO spheroids (clustered when coarse meal) + Periclase MgO octahedra
  for (; i < ends[4]; i++) {
    const isPericlase = rng() < 0.24;
    if (isPericlase) {
      const host = fcaoGrains[Math.floor(rng() * fcaoGrains.length)];
      const d = randomDirection(rng);
      // Octahedral L1 projection to shape angular MgO periclase
      const norm1 = Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]) || 1;
      const rad = 0.55 * (0.4 + 0.6 * rng());
      const p = [
        host.center[0] + (d[0] / norm1) * rad + 0.85 * host.u[0],
        host.center[1] + (d[1] / norm1) * rad + 0.85 * host.u[1],
        host.center[2] + (d[2] / norm1) * rad + 0.85 * host.u[2]
      ];
      writePoint(data, i, p, 4, 0.85, 0.85, 1.0, d, d);
    } else {
      if (reducing > 0.3 && rng() < reducing * 0.6) {
        // Alit bozunma ürünü serbest kireç: alit tanelerinin kenarında birikir
        const host = aliteGrains[Math.floor(rng() * aliteGrains.length)];
        const dd = randomDirection(rng);
        const rr = host.radius * (0.98 + 0.10 * rng());
        const pp = [
          host.center[0] + dd[0] * rr,
          host.center[1] + dd[1] * rr,
          host.center[2] + dd[2] * rr
        ];
        writePoint(data, i, pp, 4, 0.4 + 0.3 * rng(), 0.25 + 0.30 * rng(), 0.2, dd, dd);
        continue;
      }
      const g = fcaoGrains[Math.floor(rng() * fcaoGrains.length)];
      const d = randomDirection(rng);
      const rNorm = 0.25 + 0.75 * Math.pow(rng(), 0.4);
      const rad = g.radius * lerp(0.68, 1.35, clamp((freeCaOPct - 0.5) / 4.5, 0, 1)) * rNorm;
      const p = [
        g.center[0] + d[0] * rad,
        g.center[1] + d[1] * rad,
        g.center[2] + d[2] * rad
      ];
      writePoint(data, i, p, 4, rNorm, 0.25 + 0.30 * rng(), 0.2, d, d);
    }
  }

  // Region 5: Open Clinker Pores & Thermal Ion Traces
  for (; i < ends[5]; i++) {
    const pore = poreCenters[Math.floor(rng() * poreCenters.length)];
    const d = randomDirection(rng);
    const shell = 0.82 + 0.18 * rng();
    const p = [
      pore.center[0] + d[0] * pore.radius * shell,
      pore.center[1] + d[1] * pore.radius * shell,
      pore.center[2] + d[2] * pore.radius * shell
    ];
    const flow = normalize3(-d[2], 0.25, d[0]);
    writePoint(data, i, p, 5, rng(), rng(), porosityPct / 30, flow, d);
  }

  normalizeShape(data, 21.8);
  // Role map: 0=Alite core/solid, 1=Belite, 2=C3A (fibrous/lath), 3=C4AF, 4=fCaO, 5=Pore/Flow
  return decorateAndSort(data, { 0: 0, 1: 3, 2: 1, 3: 1, 4: 4, 5: 5 });
}

/**
 * 2. Hydration Evolution Builder (Specimen 3 + Custom Hydration)
 * Regions:
 * 0 = Unreacted Clinker Cores (C3S / C2S)
 * 1 = Inner/Outer Fibrous C-S-H Gel Network
 * 2 = Ettringite (AFt) Acicular Needles
 * 3 = Hexagonal Portlandite Ca(OH)2 Plates
 * 4 = Gypsum / Sulfate Reserve & Ferrite Hydrate
 * 5 = Capillary Pore Channels & Diffusing Ions
 */
export function buildHydrationSpecimen(count, seed, params = {}) {
  const rng = mulberry32(seed);
  const data = makeShapeData(count);

  const stage = clamp(Number(params.hydrationStage ?? 0.62), 0.05, 1.0);
  const sulfateBalance = params.sulfateBalance || "optimal";
  const isFlashSet = sulfateBalance === "undersulfated";
  const isFalseSet = sulfateBalance === "dehydrated_hemihydrate";

  // Etrenjit miktarı C3A ile orantılı: SR (düşük C3A) çimentoda iğne ağı belirgin şekilde azdır
  const c3aPct = clamp(Number(params.c3a ?? 8.5), 1, 18);
  const aftShare = isFlashSet ? 0.13 : lerp(0.09, 0.26, clamp((c3aPct - 1) / 12, 0, 1));
  // Yalancı priz: yarı hidrattan çöken alçı taşı kristalleri daha büyük bir pay tutar
  const gypShare = isFalseSet ? 0.16 : 0.07;
  const shares = [
    lerp(0.36, 0.14, stage),
    lerp(0.18, 0.42, stage),
    aftShare,
    lerp(0.08, 0.17, stage),
    gypShare
  ];
  const shareSum = shares.reduce((a, b) => a + b, 0);
  const shareScale = shareSum > 0.96 ? 0.96 / shareSum : 1; // gözenek payı için en az %4 bırak
  const end0 = Math.floor(count * shares[0] * shareScale);
  const end1 = end0 + Math.floor(count * shares[1] * shareScale);
  const end2 = end1 + Math.floor(count * shares[2] * shareScale);
  const end3 = end2 + Math.floor(count * shares[3] * shareScale);
  const end4 = end3 + Math.floor(count * shares[4] * shareScale);
  const end5 = count;

  const grainCenters = [];
  for (let g = 0; g < 14; g++) {
    const d = randomDirection(rng);
    const rr = g === 0 ? 0 : lerp(4.8, 13.5, rng());
    const baseR = lerp(2.6, 4.1, rng());
    grainCenters.push({
      center: [d[0] * rr, d[1] * rr * 0.86, d[2] * rr * 0.90],
      radius: baseR * lerp(1.0, 0.48, stage),
      outerRadius: baseR * lerp(1.15, 1.85, stage),
      ...makeBasis(randomDirection(rng), rng)
    });
  }

  // Portlandite hexagonal plate locations in capillary voids
  const portPlates = [];
  for (let pIdx = 0; pIdx < 20; pIdx++) {
    const d = randomDirection(rng);
    const rr = lerp(3.0, 14.2, rng());
    const basis = makeBasis(randomDirection(rng), rng);
    portPlates.push({
      center: [d[0] * rr, d[1] * rr * 0.85, d[2] * rr * 0.85],
      radius: lerp(1.2, 2.5, stage),
      halfHeight: lerp(0.16, 0.34, stage),
      ...basis
    });
  }

  // Ettringite needle anchor clusters
  const needleRoots = [];
  for (let nIdx = 0; nIdx < 240; nIdx++) {
    const g = grainCenters[Math.floor(rng() * grainCenters.length)];
    const dir = randomDirection(rng);
    const base = isFalseSet
      ? [
          g.center[0] + dir[0] * (g.outerRadius + 2.2 * rng()),
          g.center[1] + dir[1] * (g.outerRadius + 2.2 * rng()),
          g.center[2] + dir[2] * (g.outerRadius + 2.2 * rng())
        ]
      : [
          g.center[0] + dir[0] * (g.radius * 0.95),
          g.center[1] + dir[1] * (g.radius * 0.95),
          g.center[2] + dir[2] * (g.radius * 0.95)
        ];
    const len = isFlashSet ? lerp(0.6, 1.35, rng()) : lerp(2.2, 4.8, rng());
    needleRoots.push({ base, dir, len });
  }

  let i = 0;

  // Region 0: Unreacted Clinker Cores
  for (; i < end0; i++) {
    const g = grainCenters[Math.floor(rng() * grainCenters.length)];
    const sample = sampleHexagonalCrystal(g, rng, { basalBias: 0.25, edgeBias: 0.65 });
    writePoint(data, i, sample.p, 0, clamp(1 - stage, 0, 1), rng(), sample.rNorm, g.w, sample.worldN);
  }

  // Region 1: Fibrous C-S-H Gel Shell & Inter-grain Bridges
  for (; i < end1; i++) {
    const g = grainCenters[Math.floor(rng() * grainCenters.length)];
    const d = randomDirection(rng);
    const t = rng();
    const r = lerp(g.radius * 0.92, g.outerRadius * 1.28, t);
    const fibrilJitter = 0.22 * Math.sin(t * 14 + d[0] * 9);
    const p = [
      g.center[0] + d[0] * r + fibrilJitter,
      g.center[1] + d[1] * r - fibrilJitter * 0.5,
      g.center[2] + d[2] * r + fibrilJitter * 0.4
    ];
    writePoint(data, i, p, 1, t, rng(), stage, d, d);
  }

  // Region 2: Radiating Ettringite (AFt) Needles
  // Sülfat yetersizliğinde (ani priz) C3A alçı taşı olmadan hızla hidrate olur: uzun etrenjit iğneleri yerine
  // taneler arasını köprüleyen ince altıgen kalsiyum alüminat hidrat plakaları (kart-evi yapısı) oluşur.
  const flashPlates = [];
  if (isFlashSet) {
    for (let f = 0; f < 70; f++) {
      const g0 = grainCenters[Math.floor(rng() * grainCenters.length)];
      const d = randomDirection(rng);
      const dist = g0.outerRadius * (0.95 + 0.5 * rng());
      flashPlates.push({
        center: [g0.center[0] + d[0] * dist, g0.center[1] + d[1] * dist, g0.center[2] + d[2] * dist],
        radius: lerp(0.8, 1.7, rng()),
        halfHeight: 0.05,
        ...makeBasis(randomDirection(rng), rng)
      });
    }
  }
  for (; i < end2; i++) {
    if (isFlashSet) {
      const plate = flashPlates[Math.floor(rng() * flashPlates.length)];
      const sample = sampleHexagonalCrystal(plate, rng, { basalBias: 0.8, edgeBias: 0.55 });
      writePoint(data, i, sample.p, 2, sample.rNorm, rng(), 0.1, plate.w, sample.worldN);
      continue;
    }
    const needle = needleRoots[Math.floor(rng() * needleRoots.length)];
    const t = rng();
    const spread = isFlashSet ? 0.22 : 0.055;
    const off = randomDirection(rng);
    const p = [
      needle.base[0] + needle.dir[0] * needle.len * t + off[0] * spread,
      needle.base[1] + needle.dir[1] * needle.len * t + off[1] * spread,
      needle.base[2] + needle.dir[2] * needle.len * t + off[2] * spread
    ];
    writePoint(data, i, p, 2, t, rng(), isFlashSet ? 0.1 : 0.9, needle.dir, off);
  }

  // Region 3: Hexagonal Portlandite Ca(OH)2 Plates
  for (; i < end3; i++) {
    const plate = portPlates[Math.floor(rng() * portPlates.length)];
    const sample = sampleHexagonalCrystal(plate, rng, { basalBias: 0.65, edgeBias: 0.80 });
    writePoint(data, i, sample.p, 3, sample.rNorm, rng(), 0.75, plate.w, sample.worldN);
  }

  // Region 4: Sulfate / Gypsum Reserve & Ferrite Hydrate
  const gypRods = [];
  if (isFalseSet) {
    for (let r = 0; r < 90; r++) {
      const g = grainCenters[Math.floor(rng() * grainCenters.length)];
      const d = randomDirection(rng);
      const dist = g.outerRadius * 1.05 + 0.9 * rng();
      gypRods.push({
        center: [g.center[0] + d[0] * dist, g.center[1] + d[1] * dist, g.center[2] + d[2] * dist],
        dir: randomDirection(rng),
        len: lerp(1.8, 3.4, rng())
      });
    }
  }
  for (; i < end4; i++) {
    if (isFalseSet) {
      // Birbirine geçen prizmatik alçı taşı (CaSO4·2H2O) kristalleri: yalancı priz yapısı
      const rod = gypRods[Math.floor(rng() * gypRods.length)];
      const t = rng();
      const off = randomDirection(rng);
      const p = [
        rod.center[0] + rod.dir[0] * (t - 0.5) * rod.len + off[0] * 0.2,
        rod.center[1] + rod.dir[1] * (t - 0.5) * rod.len + off[1] * 0.2,
        rod.center[2] + rod.dir[2] * (t - 0.5) * rod.len + off[2] * 0.2
      ];
      writePoint(data, i, p, 4, t, rng(), 0.9, rod.dir, off);
      continue;
    }
    const g = grainCenters[Math.floor(rng() * grainCenters.length)];
    const d = randomDirection(rng);
    const rad = lerp(0.5, 1.3, rng());
    const offset = g.outerRadius * 0.85;
    const p = [
      g.center[0] + d[0] * offset + randomDirection(rng)[0] * rad,
      g.center[1] + d[1] * offset + randomDirection(rng)[1] * rad,
      g.center[2] + d[2] * offset + randomDirection(rng)[2] * rad
    ];
    writePoint(data, i, p, 4, rng(), rng(), 0.5, d, d);
  }

  // Region 5: Capillary Pore Solution & Diffusing Ions
  for (; i < end5; i++) {
    const gA = grainCenters[Math.floor(rng() * grainCenters.length)];
    const gB = grainCenters[(Math.floor(rng() * (grainCenters.length - 1)) + 1) % grainCenters.length];
    const t = rng();
    const off = randomDirection(rng);
    const envelope = 0.75 * Math.sin(t * Math.PI);
    const p = [
      lerp(gA.center[0], gB.center[0], t) + off[0] * envelope,
      lerp(gA.center[1], gB.center[1], t) + off[1] * envelope,
      lerp(gA.center[2], gB.center[2], t) + off[2] * envelope
    ];
    const flow = normalize3(gB.center[0] - gA.center[0], gB.center[1] - gA.center[1], gB.center[2] - gA.center[2]);
    writePoint(data, i, p, 5, t, rng(), 1.0 - stage, flow, off);
  }

  normalizeShape(data, 21.8);
  return decorateAndSort(data, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 });
}

/**
 * 3. Low-Carbon Pozzolanic / LC3 SCM Matrix Builder (Specimen 4 + Custom Blended Cement)
 * Regions:
 * 0 = Clinker Cores
 * 1 = Dense Secondary C-(A)-S-H & Carboaluminate Gel
 * 2 = Ettringite / Hemicarboaluminate Needles
 * 3 = Partially Consumed / Etched Portlandite Remnants
 * 4 = SCM Particles (Calcined Clay Plates, Angular Slag, Hollow Fly-Ash Cenospheres)
 * 5 = Refined Disconnected Capillary Pores
 */
export function buildScmSpecimen(count, seed, params = {}) {
  const rng = mulberry32(seed);
  const data = makeShapeData(count);

  const scmPct = clamp(Number(params.scmPercent ?? 40), 10, 55);
  const scmShare = scmPct / 100;

  const end0 = Math.floor(count * lerp(0.24, 0.14, scmShare));
  const end1 = end0 + Math.floor(count * 0.36);
  const end2 = end1 + Math.floor(count * 0.14);
  const end3 = end2 + Math.floor(count * lerp(0.11, 0.055, scmShare));
  const end4 = end3 + Math.floor(count * lerp(0.12, 0.24, scmShare));
  const end5 = count;

  const clinkerCores = [];
  for (let c = 0; c < 10; c++) {
    const d = randomDirection(rng);
    const rr = lerp(2.0, 12.8, rng());
    clinkerCores.push({
      center: [d[0] * rr, d[1] * rr * 0.85, d[2] * rr * 0.88],
      radius: lerp(1.6, 2.5, rng()),
      halfHeight: lerp(1.3, 2.1, rng()),
      ...makeBasis(randomDirection(rng), rng)
    });
  }

  const scmParticles = [];
  for (let s = 0; s < 18; s++) {
    const d = randomDirection(rng);
    const rr = lerp(2.5, 14.2, rng());
    const type = s % 3; // 0: fly-ash cenosphere, 1: angular slag shard, 2: calcined clay platelet stack
    scmParticles.push({
      center: [d[0] * rr, d[1] * rr * 0.88, d[2] * rr * 0.88],
      radius: type === 0 ? lerp(1.6, 2.8, rng()) : lerp(1.8, 3.0, rng()),
      halfHeight: type === 2 ? 0.38 : lerp(1.2, 2.2, rng()),
      type,
      ...makeBasis(randomDirection(rng), rng)
    });
  }

  const portRemnants = [];
  for (let k = 0; k < 12; k++) {
    const d = randomDirection(rng);
    const rr = lerp(3.5, 13.0, rng());
    portRemnants.push({
      center: [d[0] * rr, d[1] * rr * 0.85, d[2] * rr * 0.85],
      radius: lerp(0.75, 1.35, rng()),
      halfHeight: 0.18,
      ...makeBasis(randomDirection(rng), rng)
    });
  }

  let i = 0;

  // Region 0: Clinker Cores
  for (; i < end0; i++) {
    const g = clinkerCores[Math.floor(rng() * clinkerCores.length)];
    const sample = sampleHexagonalCrystal(g, rng, { basalBias: 0.25, edgeBias: 0.65 });
    writePoint(data, i, sample.p, 0, sample.rNorm, rng(), 0.5, g.w, sample.worldN);
  }

  // Region 1: Dense Secondary C-(A)-S-H & Carboaluminate Gel filling inter-particle space
  for (; i < end1; i++) {
    const anchorList = rng() < 0.55 ? scmParticles : clinkerCores;
    const host = anchorList[Math.floor(rng() * anchorList.length)];
    const d = randomDirection(rng);
    const t = rng();
    const r = host.radius * lerp(0.95, 2.15, t);
    const p = [
      host.center[0] + d[0] * r,
      host.center[1] + d[1] * r,
      host.center[2] + d[2] * r
    ];
    writePoint(data, i, p, 1, t, rng(), 0.85, d, d);
  }

  // Region 2: Ettringite & Carboaluminate Needles
  for (; i < end2; i++) {
    const host = scmParticles[Math.floor(rng() * scmParticles.length)];
    const dir = randomDirection(rng);
    const t = rng();
    const len = lerp(1.2, 2.9, rng());
    const p = [
      host.center[0] + dir[0] * (host.radius * 0.9 + len * t),
      host.center[1] + dir[1] * (host.radius * 0.9 + len * t),
      host.center[2] + dir[2] * (host.radius * 0.9 + len * t)
    ];
    writePoint(data, i, p, 2, t, rng(), 0.75, dir, dir);
  }

  // Region 3: Partially Consumed / Etched Portlandite Remnants
  for (; i < end3; i++) {
    const plate = portRemnants[Math.floor(rng() * portRemnants.length)];
    const sample = sampleHexagonalCrystal(plate, rng, { basalBias: 0.6, edgeBias: 0.82 });
    const etch = sample.rNorm > 0.75 ? (rng() - 0.5) * 0.25 : 0;
    const p = [sample.p[0] + etch, sample.p[1] + etch, sample.p[2] + etch];
    writePoint(data, i, p, 3, sample.rNorm, rng(), 0.4, plate.w, sample.worldN);
  }

  // Region 4: SCM Particles (Fly-ash spheres, Angular Slag, Calcined Clay platelets)
  for (; i < end4; i++) {
    const s = scmParticles[Math.floor(rng() * scmParticles.length)];
    if (s.type === 0) {
      // Spherical fly-ash cenosphere shell + reactive glass halo
      const d = randomDirection(rng);
      const r = s.radius * lerp(0.84, 1.05, rng());
      const p = [s.center[0] + d[0] * r, s.center[1] + d[1] * r, s.center[2] + d[2] * r];
      writePoint(data, i, p, 4, rng(), 0.15, 0.2, d, d);
    } else if (s.type === 1) {
      // Angular slag shard
      const sample = sampleHexagonalCrystal(s, rng, { basalBias: 0.35, edgeBias: 0.8 });
      writePoint(data, i, sample.p, 4, sample.rNorm, 0.55, 0.6, s.w, sample.worldN);
    } else {
      // Stacked calcined clay (metakaolin) platelet
      const layer = (Math.floor(rng() * 4) - 1.5) * 0.45;
      const sample = sampleHexagonalCrystal(s, rng, { basalBias: 0.75, edgeBias: 0.7 });
      const p = [
        sample.p[0] + s.w[0] * layer,
        sample.p[1] + s.w[1] * layer,
        sample.p[2] + s.w[2] * layer
      ];
      writePoint(data, i, p, 4, sample.rNorm, 0.88, 0.95, s.w, sample.worldN);
    }
  }

  // Region 5: Refined Disconnected Capillary Pores
  for (; i < end5; i++) {
    const d = randomDirection(rng);
    const rr = lerp(2.0, 14.5, rng());
    const t = rng();
    const p = [
      d[0] * rr + Math.sin(t * 6.28) * 0.6,
      d[1] * rr * 0.85,
      d[2] * rr * 0.85 + Math.cos(t * 6.28) * 0.6
    ];
    const flow = normalize3(-d[2], 0.2, d[0]);
    writePoint(data, i, p, 5, t, rng(), 0.35, flow, d);
  }

  normalizeShape(data, 21.8);
  return decorateAndSort(data, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 });
}

/**
 * Resolves exact 3D particle coordinates for each petrographic annotation callout.
 */
export function resolveSpecimenAnchors(shapeData, annotations) {
  return annotations.map(ann => {
    let bestIdx = 0;
    let bestDist = Infinity;
    let fallbackIdx = 0;
    let fallbackDist = Infinity;

    const len = shapeData.role.length;
    for (let i = 0; i < len; i++) {
      const p3 = i * 3;
      const p4 = i * 4;
      const dx = shapeData.position[p3] - ann.hint[0];
      const dy = shapeData.position[p3 + 1] - ann.hint[1];
      const dz = shapeData.position[p3 + 2] - ann.hint[2];
      const d2 = dx * dx + dy * dy + dz * dz;

      if (d2 < fallbackDist) {
        fallbackDist = d2;
        fallbackIdx = p3;
      }
      if (Math.abs(shapeData.meta[p4] - ann.region) <= 0.1 && d2 < bestDist) {
        bestDist = d2;
        bestIdx = p3;
      }
    }

    const chosen = bestDist < Infinity ? bestIdx : fallbackIdx;
    return [
      shapeData.position[chosen],
      shapeData.position[chosen + 1],
      shapeData.position[chosen + 2]
    ];
  });
}
