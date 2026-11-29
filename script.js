/* ============================================================
   Página de la pregunta — Iztel
   ============================================================ */
(() => {
  "use strict";

  const btnYes = document.getElementById("btnYes");
  const btnNo = document.getElementById("btnNo");
  const hint = document.getElementById("hint");
  const hearts = document.getElementById("hearts");

  /* ---------------- Corazones flotando ---------------- */
  const heartCount = window.matchMedia("(max-width: 600px)").matches ? 14 : 24;
  const palette = ["#ff9ab5", "#ff6b95", "#ffc2d3", "#f4c98a"];

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.setProperty("--s", (10 + Math.random() * 20).toFixed(1) + "px");
    heart.style.setProperty("--d", (11 + Math.random() * 14).toFixed(1) + "s");
    heart.style.setProperty("--delay", (-Math.random() * 22).toFixed(1) + "s");
    heart.style.setProperty("--x", (Math.random() * 140 - 70).toFixed(0) + "px");
    heart.style.setProperty("--r", (Math.random() * 90 - 45).toFixed(0) + "deg");
    heart.style.setProperty("--o", (0.22 + Math.random() * 0.42).toFixed(2));
    heart.style.setProperty("--c", palette[i % palette.length]);
    hearts.appendChild(heart);
  }

  /* ---------------- Decir que sí ---------------- */
  let leaving = false;

  btnYes.addEventListener("click", (event) => {
    event.preventDefault();
    if (leaving) return;
    leaving = true;

    burstHearts(btnYes);
    document.body.classList.add("leaving");

    window.setTimeout(() => {
      window.location.href = btnYes.getAttribute("href") || "roses.html";
    }, 640);
  });

  function burstHearts(element) {
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 16; i++) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = Math.random() > 0.45 ? "♥" : "✦";
      heart.setAttribute("aria-hidden", "true");
      heart.style.left = cx + "px";
      heart.style.top = cy + "px";

      const angle = Math.random() * Math.PI * 2;
      const distance = 55 + Math.random() * 130;
      heart.style.setProperty("--dx", (Math.cos(angle) * distance).toFixed(0) + "px");
      heart.style.setProperty("--dy", (Math.sin(angle) * distance - 30).toFixed(0) + "px");
      heart.style.setProperty("--rot", (Math.random() * 260 - 130).toFixed(0) + "deg");
      heart.style.fontSize = (12 + Math.random() * 17).toFixed(0) + "px";
      heart.style.color = palette[i % palette.length];

      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 1200);
    }
  }

  /* ---------------- El botón "No" que huye ---------------- */
  const noMessages = [
    "No",
    "¿Segura??",
    "¿Segura, segura? 🥺",
    "Porfaaa nooo 😭",
    "No me digas eso…",
    "Piénsalo otra vez 💔",
    "Mi corazón no resiste",
    "¿Y si mejor sí? 🌹",
    "Ya no hay escapatoria 😌"
  ];

  const noHints = [
    "Piénsalo bien… 🥺",
    "Creo que te equivocaste 🤨",
    "Ese botón no funciona muy bien 😅",
    "¿En serio me vas a decir que no? 💔",
    "Mi corazón está en juego…",
    "Anda, di que sí 🌹",
    "Te estoy esperando…",
    "Solo queda una opción 💗"
  ];

  let noCount = 0;
  let noGone = false;

  btnNo.addEventListener("click", () => {
    if (noGone) return;
    noCount++;

    const message = noMessages[Math.min(noCount, noMessages.length - 1)];
    btnNo.textContent = message;

    if (noCount >= noMessages.length) {
      noGone = true;
      hint.textContent = "Solo queda una respuesta posible… 💗";
      btnNo.style.left = btnNo.getBoundingClientRect().left + "px";
      btnNo.style.top = btnNo.getBoundingClientRect().top + "px";
      btnNo.classList.add("runaway");

      window.setTimeout(() => {
        btnNo.classList.add("poof");
        window.setTimeout(() => btnNo.remove(), 620);
      }, 900);
      return;
    }

    hint.textContent = noHints[Math.min(noCount - 1, noHints.length - 1)];

    // El "Sí" va creciendo poquito a poquito
    const grow = Math.min(1 + noCount * 0.07, 1.45);
    btnYes.style.transform = "scale(" + grow.toFixed(3) + ")";

    moveNoButton();
  });

  function moveNoButton() {
    if (!btnNo.classList.contains("runaway")) {
      const rect = btnNo.getBoundingClientRect();
      btnNo.style.left = rect.left + "px";
      btnNo.style.top = rect.top + "px";
      btnNo.classList.add("runaway");
      // Lo sacamos de la tarjeta: su backdrop-filter convertiría al botón
      // en "fixed" relativo a la tarjeta en lugar de la pantalla.
      document.body.appendChild(btnNo);
      void btnNo.offsetWidth; // fuerza el reflow para animar el primer salto
    }

    const pad = 22;
    const width = btnNo.offsetWidth;
    const height = btnNo.offsetHeight;
    const maxX = Math.max(pad, window.innerWidth - width - pad);
    const maxY = Math.max(pad, window.innerHeight - height - pad);
    const rangeX = Math.max(0, maxX - pad);
    const rangeY = Math.max(0, maxY - pad);
    const yesRect = btnYes.getBoundingClientRect();
    const card = document.querySelector(".card");
    const cardRect = card ? card.getBoundingClientRect() : null;

    let x = pad;
    let y = pad;
    let tries = 0;

    do {
      x = pad + Math.random() * rangeX;
      y = pad + Math.random() * rangeY;
      tries++;
    } while (
      tries < 60 &&
      (overlaps(x, y, width, height, yesRect, 18) ||
        (cardRect && overlaps(x, y, width, height, cardRect, 10)))
    );

    btnNo.style.left = x + "px";
    btnNo.style.top = y + "px";
    btnNo.style.transform = "rotate(" + (Math.random() * 10 - 5).toFixed(1) + "deg)";
  }

  function overlaps(x, y, w, h, rect, margin) {
    return (
      x < rect.right + margin &&
      x + w > rect.left - margin &&
      y < rect.bottom + margin &&
      y + h > rect.top - margin
    );
  }

  /* Mantener el botón huésped dentro de la pantalla al redimensionar */
  window.addEventListener("resize", () => {
    if (!btnNo.isConnected || !btnNo.classList.contains("runaway")) return;

    const width = btnNo.offsetWidth;
    const height = btnNo.offsetHeight;
    const currentX = parseFloat(btnNo.style.left) || 12;
    const currentY = parseFloat(btnNo.style.top) || 12;

    const x = Math.max(12, Math.min(currentX, window.innerWidth - width - 12));
    const y = Math.max(12, Math.min(currentY, window.innerHeight - height - 12));

    btnNo.style.left = x + "px";
    btnNo.style.top = y + "px";
  });
})();
