/**
 * High-resolution image export for the current 3D / Ono view.
 *
 * - "screen" mode keeps the dark, glowing look.
 * - "print" mode converts the additive-light render to ink on white paper
 *   (white background, colour kept, glow becomes a soft tint) so it is usable on
 *   paper and in documents. The PNG is sRGB; CMYK conversion needs external tools.
 * - An optional caption band carries specimen name, phase legend, Bogue values,
 *   a model disclaimer and the site address, so the picture keeps its context.
 *
 * Everything is produced in the browser; nothing is uploaded.
 */

const SIZES = {
  standard: 1920,
  high: 3840,
  print: 3508 // A4 landscape at 300 dpi
};

// ---------- PNG helpers (embed 300 dpi so printers scale correctly) ----------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function withPngDpi(buffer, dpi) {
  const src = new Uint8Array(buffer);
  const ppm = Math.round(dpi / 0.0254);
  const chunk = new Uint8Array(21); // length(4) + type(4) + data(9) + crc(4)
  const view = new DataView(chunk.buffer);
  view.setUint32(0, 9);
  chunk.set([0x70, 0x48, 0x59, 0x73], 4); // "pHYs"
  view.setUint32(8, ppm);
  view.setUint32(12, ppm);
  chunk[16] = 1; // unit: metre
  view.setUint32(17, crc32(chunk.subarray(4, 17)));
  const ihdrEnd = 8 + 8 + 13 + 4; // signature + IHDR chunk
  const out = new Uint8Array(src.length + chunk.length);
  out.set(src.subarray(0, ihdrEnd), 0);
  out.set(chunk, ihdrEnd);
  out.set(src.subarray(ihdrEnd), ihdrEnd + chunk.length);
  return out;
}

// ---------- print conversion: additive light on black -> ink on white ----------
function toPrintInk(ctx2d, w, h) {
  const img = ctx2d.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
    const m = Math.max(r, g, b);
    // coverage: how much "ink" this pixel carries (the near-black background carries none)
    const t = Math.min(1, Math.max(0, (m - 0.05) / 0.5));
    const a = t * t * (3 - 2 * t);
    const k = m > 0.001 ? 0.84 / m : 0; // normalise hue, keep it slightly darker than paper
    d[i] = 255 * (1 - a) + Math.min(1, r * k) * 255 * a;
    d[i + 1] = 255 * (1 - a) + Math.min(1, g * k) * 255 * a;
    d[i + 2] = 255 * (1 - a) + Math.min(1, b * k) * 255 * a;
    d[i + 3] = 255;
  }
  ctx2d.putImageData(img, 0, 0);
}

// ---------- caption band ----------
function drawCaption(ctx2d, w, y0, bandH, cap, print) {
  const u = w / 1920;
  const ink = print ? "#0b1424" : "#e8f0ff";
  const muted = print ? "#4b5b73" : "#8aa4c8";
  const rule = print ? "#c9d3e2" : "#1c2a44";
  ctx2d.fillStyle = print ? "#ffffff" : "#050a14";
  ctx2d.fillRect(0, y0, w, bandH);
  ctx2d.fillStyle = rule;
  ctx2d.fillRect(0, y0, w, Math.max(1, Math.round(2 * u)));

  const pad = Math.round(48 * u);
  let y = y0 + Math.round(58 * u);
  ctx2d.textBaseline = "alphabetic";

  ctx2d.fillStyle = muted;
  ctx2d.font = `600 ${Math.round(17 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
  ctx2d.fillText(cap.kicker.toUpperCase(), pad, y);

  y += Math.round(46 * u);
  ctx2d.fillStyle = ink;
  ctx2d.font = `700 ${Math.round(38 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
  ctx2d.fillText(cap.title, pad, y);

  if (cap.subtitle) {
    y += Math.round(34 * u);
    ctx2d.fillStyle = muted;
    ctx2d.font = `400 ${Math.round(21 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
    ctx2d.fillText(cap.subtitle, pad, y);
  }

  // phase legend (right side, wraps in two columns)
  const colX = [Math.round(w * 0.56), Math.round(w * 0.78)];
  const rowH = Math.round(34 * u);
  ctx2d.font = `500 ${Math.round(19 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
  cap.phases.forEach((p, i) => {
    const cx = colX[i % 2];
    const cy = y0 + Math.round(52 * u) + Math.floor(i / 2) * rowH;
    // swatch: solid colour, or the first stop of a gradient
    const swatch = /gradient/.test(p.color) ? (p.color.match(/#[0-9a-fA-F]{6}/) || ["#a855f7"])[0] : p.color;
    ctx2d.fillStyle = swatch;
    ctx2d.beginPath();
    ctx2d.arc(cx + Math.round(8 * u), cy - Math.round(6 * u), Math.round(8 * u), 0, Math.PI * 2);
    ctx2d.fill();
    if (print) {
      ctx2d.strokeStyle = "#0b1424";
      ctx2d.lineWidth = Math.max(1, u);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = ink;
    ctx2d.fillText(p.name, cx + Math.round(26 * u), cy);
  });

  // values line(s)
  let ly = y0 + bandH - Math.round(92 * u);
  ctx2d.fillStyle = ink;
  ctx2d.font = `500 ${Math.round(19 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
  cap.lines.forEach(line => {
    ctx2d.fillText(line, pad, ly);
    ly += Math.round(28 * u);
  });

  // footer
  ctx2d.fillStyle = muted;
  ctx2d.font = `400 ${Math.round(15 * u)}px -apple-system, "Helvetica Neue", Arial, sans-serif`;
  const footerY = y0 + bandH - Math.round(22 * u);
  ctx2d.fillText(cap.disclaimer, pad, footerY);
  const right = `${cap.url} · ${cap.date}`;
  ctx2d.textAlign = "right";
  ctx2d.fillText(right, w - pad, footerY);
  ctx2d.textAlign = "left";
}

function captionHeight(w, cap) {
  const u = w / 1920;
  const legendRows = Math.ceil(cap.phases.length / 2);
  const base = 150 + cap.lines.length * 28 + 60;
  const legend = 52 + legendRows * 34 + 90;
  return Math.round(Math.max(base, legend, 250) * u);
}

function slug(text) {
  return String(text)
    .replace(/İ/g, "i").toLowerCase()
    .replace(/[ğ]/g, "g").replace(/[ü]/g, "u").replace(/[ş]/g, "s").replace(/[ı]/g, "i").replace(/[ö]/g, "o").replace(/[ç]/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .slice(0, 48) || "goruntu";
}

/**
 * ctx: {
 *   renderer, camera, finalComposer, bloomComposer, sharedUniforms,
 *   BLOOM_LAYER, isMobile, getViewport(): {w,h},
 *   renderFrame(): void   // renders bloom + final composers once
 *   markDirty(): void
 *   getCaption(): { kicker, title, subtitle, phases, lines, disclaimer, url }
 *   getViewKey(): string  // "3d" | "ono"
 * }
 */
export function createImageExporter(ctx) {
  function pickWidth(sizeKey) {
    const cap = ctx.isMobile ? 2560 : 4096;
    const hw = ctx.renderer.capabilities.maxTextureSize || 4096;
    return Math.min(SIZES[sizeKey] || SIZES.standard, cap, hw);
  }

  function renderHiRes(width) {
    const { renderer, finalComposer, sharedUniforms } = ctx;
    const vp = ctx.getViewport();
    const aspect = vp.w / vp.h;
    let W = width;
    let H = Math.round(W / aspect);
    if (H > W) {
      H = W;
      W = Math.round(H * aspect);
    }
    const prevPR = renderer.getPixelRatio();
    const prevUniformPR = sharedUniforms.uPixelRatio.value;

    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    finalComposer.setPixelRatio(1);
    finalComposer.setSize(W, H);
    // keep particle size proportional to the picture (device pixels per CSS pixel)
    sharedUniforms.uPixelRatio.value = W / vp.w;

    let out = null;
    try {
      ctx.renderFrame();
      out = document.createElement("canvas");
      out.width = W;
      out.height = H;
      // must copy in the same task as the render: the drawing buffer is not preserved
      out.getContext("2d").drawImage(renderer.domElement, 0, 0);
    } finally {
      renderer.setPixelRatio(prevPR);
      renderer.setSize(vp.w, vp.h);
      finalComposer.setPixelRatio(prevPR);
      finalComposer.setSize(vp.w, vp.h);
      sharedUniforms.uPixelRatio.value = prevUniformPR;
      ctx.markDirty();
    }
    return out;
  }

  /** @returns {Promise<{blob: Blob, filename: string, width: number, height: number}>} */
  async function exportImage({ size = "standard", mode = "screen", caption = true } = {}) {
    const print = mode === "print";
    const sceneCanvas = renderHiRes(pickWidth(size));
    const W = sceneCanvas.width;
    const H = sceneCanvas.height;

    const cap = caption ? ctx.getCaption() : null;
    const bandH = cap ? captionHeight(W, cap) : 0;

    const out = document.createElement("canvas");
    out.width = W;
    out.height = H + bandH;
    const c = out.getContext("2d");
    c.drawImage(sceneCanvas, 0, 0);
    if (print) toPrintInk(c, W, H);
    if (cap) {
      cap.date = new Date().toISOString().slice(0, 10);
      drawCaption(c, W, H, bandH, cap, print);
    }

    const png = await new Promise((resolve, reject) =>
      out.toBlob(b => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/png")
    );
    let blob = png;
    if (size === "print") {
      const buf = await png.arrayBuffer();
      blob = new Blob([withPngDpi(buf, 300)], { type: "image/png" });
    }
    const name = slug(cap ? cap.title : "klinker-atlasi");
    return {
      blob,
      width: out.width,
      height: out.height,
      filename: `klinker-atlasi_${name}_${ctx.getViewKey()}_${print ? "baski" : "ekran"}_${out.width}px.png`
    };
  }

  function download({ blob, filename }) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  return { exportImage, download, pickWidth };
}
