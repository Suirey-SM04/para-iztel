/* ============================================================
   Página del ramo de rosas — Iztel
   ============================================================ */
(() => {
  "use strict";

  /* ------------------------------------------------------------
     ⚠️ CAMBIA ESTE CÓDIGO POR EL CÓDIGO REAL DEL VIDEOJUEGO
     ------------------------------------------------------------ */
  const GAME_CODE = "MKHRR-T6Q72-RMPM6-DX7GT-C4JVZ";

  const overlay = document.getElementById("overlay");
  const bouquet = document.getElementById("bouquet");
  const closeBtn = document.getElementById("closeBtn");
  const scratchWrap = document.getElementById("scratchWrap");
  const scratchLabel = document.querySelector(".scratch-label");
  const codeBox = document.getElementById("codeBox");
  const codeEl = document.getElementById("code");
  const copyHint = document.getElementById("copyHint");
  const revealLink = document.getElementById("revealLink");
  const canvas = document.getElementById("scratch");
  const roseLayer = document.getElementById("roseLayer");
  const petals = document.getElementById("petals");

  codeEl.textContent = GAME_CODE;

  /* ================= Pétalos cayendo ================= */
  const petalCount = window.matchMedia("(max-width: 600px)").matches ? 10 : 18;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal-fall";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.setProperty("--s", (9 + Math.random() * 11).toFixed(1) + "px");
    petal.style.setProperty("--d", (14 + Math.random() * 12).toFixed(1) + "s");
    petal.style.setProperty("--delay", (-Math.random() * 26).toFixed(1) + "s");
    petal.style.setProperty("--drift", (Math.random() * 200 - 100).toFixed(0) + "px");
    petals.appendChild(petal);
  }

  /* ================= Ramo de rosas ================= */
  const roses = [
    { x: 50, y: 26, size: 30, z: 4, delay: 0.00 },
    { x: 27, y: 37, size: 24, z: 5, delay: 0.12 },
    { x: 73, y: 35, size: 24, z: 5, delay: 0.20 },
    { x: 38, y: 47, size: 21, z: 6, delay: 0.30 },
    { x: 63, y: 46, size: 21, z: 6, delay: 0.38 },
    { x: 14, y: 52, size: 19, z: 7, delay: 0.46 },
    { x: 86, y: 51, size: 19, z: 7, delay: 0.54 }
  ];

  const rings = [
    { count: 8, scale: 1.00, dist: 10, cls: "outer", offset: 0,  z: 10 },
    { count: 6, scale: 0.80, dist: 7,  cls: "mid",   offset: 26, z: 14 },
    { count: 5, scale: 0.60, dist: 4,  cls: "inner", offset: 14, z: 18 },
    { count: 3, scale: 0.40, dist: 2,  cls: "core",  offset: 40, z: 22 }
  ];

  roses.forEach((data) => {
    const rose = document.createElement("span");
    rose.className = "rose";
    rose.style.left = data.x + "%";
    rose.style.top = data.y + "%";
    rose.style.setProperty("--size", data.size + "%");
    rose.style.setProperty("--z", data.z);
    rose.style.setProperty("--delay", data.delay + "s");

    rings.forEach((ring) => {
      for (let i = 0; i < ring.count; i++) {
        const petal = document.createElement("span");
        petal.className = "petal " + ring.cls;
        const angle = (360 / ring.count) * i + ring.offset;
        petal.style.zIndex = ring.z;
        petal.style.transform =
          "rotate(" + angle + "deg) translateY(-" + ring.dist + "%) scale(" + ring.scale + ")";
        rose.appendChild(petal);
      }
    });

    const bud = document.createElement("span");
    bud.className = "bud";
    rose.appendChild(bud);

    roseLayer.appendChild(rose);
  });

  /* ================= Abrir y cerrar la tarjeta ================= */
  function openCard() {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    if (!initialized) initCanvas();

    window.setTimeout(() => {
      closeBtn.focus({ preventScroll: true });
    }, 320);
  }

  function closeCard() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    bouquet.focus({ preventScroll: true });
  }

  bouquet.addEventListener("click", openCard);
  closeBtn.addEventListener("click", closeCard);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeCard();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("open")) closeCard();
  });

  // Enlace directo a la tarjeta: roses.html#regalo
  if (window.location.hash === "#regalo") {
    window.setTimeout(openCard, 600);
  }

  /* ================= Rascar el código ================= */
  let ctx = null;
  let initialized = false;
  let scratching = false;
  let lastPoint = null;
  let revealed = false;
  let revealedAt = 0;
  let lastCheck = 0;
  let dpr = 1;
  let cssWidth = 0;
  let cssHeight = 0;

  const sample = document.createElement("canvas");
  sample.width = 64;
  sample.height = 32;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });

  function initCanvas() {
    cssWidth = scratchWrap.clientWidth;
    cssHeight = scratchWrap.clientHeight;
    if (!cssWidth || !cssHeight) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);

    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFoil();
    initialized = true;
  }

  function drawFoil() {
    const w = cssWidth;
    const h = cssHeight;

    const foil = ctx.createLinearGradient(0, 0, w, h);
    foil.addColorStop(0, "#f7d9c4");
    foil.addColorStop(0.3, "#eeb49c");
    foil.addColorStop(0.55, "#f9e3d2");
    foil.addColorStop(0.8, "#e3a58c");
    foil.addColorStop(1, "#f3cdb6");
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, w, h);

    // Brillo diagonal
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = "#ffffff";
    for (let x = -h; x < w + h; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + 12, h);
      ctx.lineTo(x + 12 + h, 0);
      ctx.lineTo(x + h, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Destellos
    ctx.save();
    ctx.strokeStyle = "rgba(255, 250, 245, .8)";
    ctx.lineWidth = 1.4;
    const sparkles = [
      [w * 0.14, h * 0.3, 6],
      [w * 0.84, h * 0.68, 8],
      [w * 0.76, h * 0.24, 5],
      [w * 0.24, h * 0.76, 5]
    ];
    sparkles.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      ctx.stroke();
    });
    ctx.restore();

    // Texto
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(122, 32, 55, .8)";
    ctx.font = "600 " + Math.max(14, Math.min(19, w * 0.045)) + "px Poppins, sans-serif";
    ctx.fillText("RASCA AQUÍ ✨", w / 2, h / 2 - 7);

    ctx.fillStyle = "rgba(122, 32, 55, .55)";
    ctx.font = "500 " + Math.max(10, Math.min(12, w * 0.03)) + "px Poppins, sans-serif";
    ctx.fillText("con tu dedo o el mouse", w / 2, h / 2 + 17);
  }

  function pointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = cssWidth / rect.width;
    const scaleY = cssHeight / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
  }

  function scratchAt(point) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  function scratchLine(from, to) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 48;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }

  function scratchedRatio() {
    sampleCtx.clearRect(0, 0, 64, 32);
    sampleCtx.drawImage(canvas, 0, 0, 64, 32);
    const data = sampleCtx.getImageData(0, 0, 64, 32).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 40) clear++;
    }
    return clear / (64 * 32);
  }

  function checkProgress() {
    const now = performance.now();
    if (now - lastCheck < 200) return;
    lastCheck = now;
    if (scratchedRatio() > 0.45) revealCode();
  }

  function revealCode() {
    if (revealed) return;
    revealed = true;
    revealedAt = performance.now();
    scratchWrap.classList.add("revealed");
    if (scratchLabel) scratchLabel.textContent = "¡Aquí está tu regalo!";
    burstHearts();
  }

  function burstHearts() {
    const rect = scratchWrap.getBoundingClientRect();
    const palette = ["#e2436c", "#d81b4f", "#f47d9c", "#c9964e"];

    for (let i = 0; i < 14; i++) {
      const heart = document.createElement("span");
      heart.className = "mini-heart";
      heart.textContent = Math.random() > 0.35 ? "♥" : "✦";
      heart.style.left = rect.left + rect.width / 2 + "px";
      heart.style.top = rect.top + rect.height / 2 + "px";
      heart.style.position = "fixed";
      heart.style.setProperty("--dx", (Math.random() * 220 - 110).toFixed(0) + "px");
      heart.style.setProperty("--dy", (-30 - Math.random() * 90).toFixed(0) + "px");
      heart.style.setProperty("--rot", (Math.random() * 200 - 100).toFixed(0) + "deg");
      heart.style.setProperty("--fs", (12 + Math.random() * 14).toFixed(0) + "px");
      heart.style.setProperty("--c", palette[i % palette.length]);
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 1100);
    }
  }

  /* ----- Eventos del rascado ----- */
  canvas.addEventListener("pointerdown", (event) => {
    if (!ctx || revealed) return;
    event.preventDefault();
    scratching = true;
    lastPoint = pointerPosition(event);
    canvas.setPointerCapture(event.pointerId);
    scratchAt(lastPoint);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!scratching || revealed) return;
    event.preventDefault();
    const point = pointerPosition(event);
    scratchLine(lastPoint, point);
    lastPoint = point;
    checkProgress();
  });

  function stopScratching() {
    if (!scratching) return;
    scratching = false;
    lastPoint = null;
    if (ctx && !revealed && scratchedRatio() > 0.45) revealCode();
  }

  canvas.addEventListener("pointerup", stopScratching);
  canvas.addEventListener("pointercancel", stopScratching);

  revealLink.addEventListener("click", revealCode);

  /* ----- Copiar el código ----- */
  let copyDown = null;

  codeBox.addEventListener("pointerdown", (event) => {
    copyDown = { x: event.clientX, y: event.clientY };
  });

  codeBox.addEventListener("pointercancel", () => {
    copyDown = null;
  });

  codeBox.addEventListener("pointerup", async (event) => {
    if (!copyDown) return;
    const dx = event.clientX - copyDown.x;
    const dy = event.clientY - copyDown.y;
    copyDown = null;

    // Solo copiamos con un toque (no al arrastrar para rascar)
    if (!revealed || Math.hypot(dx, dy) > 12) return;
    if (performance.now() - revealedAt < 900) return;

    const copied = await copyText(GAME_CODE);
    if (!copied) return;

    copyHint.textContent = "¡copiado! 💗";
    window.setTimeout(() => {
      copyHint.textContent = "toca para copiar";
    }, 1900);
  });

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* continúa con el método clásico */
    }

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  /* ----- Inicialización ----- */
  function boot() {
    if (!initialized) initCanvas();
    if (!initialized) {
      window.setTimeout(() => {
        if (!initialized) initCanvas();
      }, 350);
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(boot).catch(boot);
  } else {
    window.addEventListener("load", boot);
  }
  window.addEventListener("load", boot);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (!initialized || revealed) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!overlay.classList.contains("open")) return;
      initCanvas();
    }, 250);
  });
})();
