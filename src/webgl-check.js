/**
 * WebGL desteği kontrolü. app.js'in İLK importu olmalı: destek yoksa yükleme
 * ekranında anlaşılır bir mesaj gösterir ve hata fırlatarak ağır numune
 * üretiminin başlamasını engeller.
 */
const MESSAGES = {
  tr: {
    title: "WebGL desteklenmiyor",
    sub: "Bu uygulama 3B grafik gerektirir. Tarayıcınızda donanım hızlandırmayı açın veya güncel bir tarayıcı kullanın."
  },
  en: {
    title: "WebGL is not supported",
    sub: "This app needs 3D graphics. Enable hardware acceleration or use an up-to-date browser."
  }
};

export function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

if (typeof document !== "undefined" && !hasWebGL()) {
  const lang = (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
  const msg = MESSAGES[lang];
  const title = document.getElementById("loader-title");
  const sub = document.getElementById("loader-sub");
  const orbit = document.querySelector(".loader-orbit");
  if (title) title.textContent = msg.title;
  if (sub) sub.textContent = msg.sub;
  if (orbit) orbit.style.display = "none";
  throw new Error("WebGL not supported");
}
