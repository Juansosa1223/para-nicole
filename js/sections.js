import { getPhotoPlaceholderHTML } from "./illustrations.js";
import { sfx } from "./audio-fx.js";

function parseSpotifyUri(url) {
  if (!url) return null;
  const match = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (!match) return null;
  return { type: match[1], id: match[2], uri: `spotify:${match[1]}:${match[2]}` };
}

function placeholderQrSvg(seedIndex = 0) {
  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      if (corner) continue;
      if ((r * 7 + c * 5 + seedIndex * 3) % 2 === 0) {
        cells.push(`<rect x="${12 + c * 8}" y="${12 + r * 8}" width="6" height="6" rx="1.5" fill="#0d2635"/>`);
      }
    }
  }
  return `
    <div class="qr-preview-box">
      <svg viewBox="0 0 96 96" class="qr-vector-svg" aria-hidden="true">
        <rect x="2" y="2" width="92" height="92" rx="12" fill="#f2fafb" />
        <rect x="10" y="10" width="22" height="22" rx="4" fill="none" stroke="#0d2635" stroke-width="4"/>
        <rect x="16" y="16" width="10" height="10" rx="2" fill="#27798b"/>
        <rect x="64" y="10" width="22" height="22" rx="4" fill="none" stroke="#0d2635" stroke-width="4"/>
        <rect x="70" y="16" width="10" height="10" rx="2" fill="#27798b"/>
        <rect x="10" y="64" width="22" height="22" rx="4" fill="none" stroke="#0d2635" stroke-width="4"/>
        <rect x="16" y="70" width="10" height="10" rx="2" fill="#27798b"/>
        ${cells.join("")}
      </svg>
      <div class="spotify-wave-bar" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
      </div>
      <p class="qr-ready-hint">Espacio listo para tu QR o link de Spotify</p>
    </div>
  `;
}

// 1. Partículas sutiles y suaves en el fondo
export function initAmbientSky() {
  const canvas = document.getElementById("ambient-sky");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  const particles = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 97) % 100) / 100,
    y: ((i * 53) % 100) / 100,
    r: 1.4 + (i % 3) * 0.85,
    vy: 0.00014 + (i % 4) * 0.00006,
    phase: i * 0.9
  }));

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const draw = (time) => {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y -= p.vy;
      if (p.y < -0.02) p.y = 1.02;
      const px = p.x * w + Math.sin(time * 0.0006 + p.phase) * 14;
      const py = p.y * h;
      const alpha = 0.2 + 0.14 * Math.sin(time * 0.0012 + p.phase);
      ctx.fillStyle = `rgba(114, 207, 196, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

// 2. Cartulina desplegable 3D con roce suave de papel
export function initCartulina3D() {
  const cartulina = document.getElementById("cartulina-3d");
  const btn = document.getElementById("cartulina-toggle-btn");
  if (!cartulina || !btn) return;

  const toggle = () => {
    const folded = cartulina.classList.toggle("is-folded");
    sfx.playPaperFlip(!folded);
  };

  cartulina.addEventListener("click", toggle);
  btn.addEventListener("click", toggle);
}

// 3. Galería de Vinilos y QRs de Spotify con acorde musical suave
export function initSpotifySection(songs = []) {
  const container = document.getElementById("songs-container");
  if (!container) return;

  container.innerHTML = songs
    .map((song, idx) => {
      const parsed = parseSpotifyUri(song.spotifyUrl);
      let qrMarkup = placeholderQrSvg(idx);

      if (song.qrImage) {
        qrMarkup = `
          <div class="qr-custom-img-wrap">
            <div class="spotify-card-frame">
              <img src="${song.qrImage}" alt="Código de Spotify para ${song.title}" class="spotify-card-img" loading="lazy">
            </div>
            <p class="qr-scan-tip">Abre <strong>Spotify → Buscar → Cámara</strong> y apunta al código (o guárdalo en tus fotos)</p>
            <a href="${song.qrImage}" download="spotify-nicole-${song.number}.jpg" class="spotify-save-code-btn">
              Guardar tarjeta para escanear en tu cel ↓
            </a>
          </div>
        `;
      } else if (parsed) {
        const scannableUrl = `https://scannables.scdn.co/uri/plain/svg/0d2635/white/640/${parsed.uri}`;
        const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=0d2635&bgcolor=f2fafb&data=${encodeURIComponent(song.spotifyUrl)}`;
        qrMarkup = `
          <div class="qr-live-pack">
            <img class="qr-real-img" src="${qrApiUrl}" alt="QR hacia Spotify: ${song.title}" loading="lazy">
            <img class="spotify-code-img" src="${scannableUrl}" alt="Código de ondas de Spotify: ${song.title}" loading="lazy">
          </div>
        `;
      }

      const actionBtn = song.spotifyUrl
        ? `<a href="${song.spotifyUrl}" target="_blank" rel="noopener noreferrer" class="spotify-open-btn">
             Abrir directo en Spotify ↗
           </a>`
        : "";

      const sleeveVisual = song.coverImage
        ? `<img src="${song.coverImage}" alt="${song.title}" class="vinyl-sleeve-cover" loading="lazy">
           <span class="sleeve-num sleeve-num-badge">${song.number}</span>`
        : `<span class="sleeve-num">${song.number}</span>`;

      return `
        <article class="vinyl-card stagger-card ${idx === 0 ? "is-open" : ""}" style="--stagger: ${idx * 95}ms" data-song-id="${song.id}">
          <button type="button" class="vinyl-card-head" aria-expanded="${idx === 0 ? "true" : "false"}">
            <div class="vinyl-sleeve-group">
              <div class="vinyl-sleeve ${song.coverImage ? "has-cover" : ""}" style="--vinyl-accent: ${song.color}">
                ${sleeveVisual}
              </div>
              <div class="vinyl-disc" aria-hidden="true">
                <span class="vinyl-label" style="background: ${song.color}"></span>
              </div>
            </div>

            <div class="vinyl-meta">
              <span class="vinyl-tag">${song.tag}</span>
              <h3 class="vinyl-title">${song.title}</h3>
              <p class="vinyl-artist">${song.artist}</p>
            </div>

            <span class="vinyl-chevron" aria-hidden="true">⌄</span>
          </button>

          <div class="vinyl-drawer">
            <div class="vinyl-drawer-inner">
              <p class="vinyl-dedication">«${song.note}»</p>
              ${qrMarkup}
              ${actionBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll(".vinyl-card").forEach((card) => {
    const head = card.querySelector(".vinyl-card-head");
    head.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      head.setAttribute("aria-expanded", willOpen ? "true" : "false");
      sfx.playVinylOpen(willOpen);
    });
  });
}

// 4. Polaroids giratorias 3D con sonido de foto/papel artesanal
export function initMomentsSection(moments = []) {
  const container = document.getElementById("moments-container");
  if (!container) return;

  container.innerHTML = moments
    .map((m, idx) => {
      const slotNum = String(idx + 1).padStart(2, "0");
      const suggested = m.suggestedFile || `foto-${slotNum}.jpg`;
      const visual = m.image
        ? `<img src="${m.image}" alt="${m.title}" class="polaroid-photo-img" loading="lazy">`
        : getPhotoPlaceholderHTML(slotNum, suggested);

      const featuredClass = m.isFeaturedGift ? " polaroid-featured-gift" : "";

      return `
        <div class="polaroid-flip-card stagger-card${featuredClass}" style="--stagger: ${(idx % 3) * 90}ms" tabindex="0" role="button" aria-label="Voltear recuerdo: ${m.title}">
          <div class="polaroid-flip-inner">
            <div class="polaroid-face polaroid-front">
              <span class="polaroid-tape" aria-hidden="true"></span>
              <div class="polaroid-frame">
                ${visual}
              </div>
              <div class="polaroid-caption">
                <span class="polaroid-date">${m.date}</span>
                <h3 class="polaroid-title">${m.title}</h3>
                <span class="polaroid-hint">Toca para voltear ↻</span>
              </div>
            </div>

            <div class="polaroid-face polaroid-back">
              <span class="polaroid-back-date">${m.date}</span>
              <h4 class="polaroid-back-title">${m.title}</h4>
              <p class="polaroid-back-note">${m.backNote}</p>
              <span class="polaroid-hint">Toca para ver el frente ↺</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".polaroid-flip-card").forEach((card) => {
    const flip = () => {
      const flipped = card.classList.toggle("is-flipped");
      sfx.playPaperFlip(flipped);
    };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip();
      }
    });
  });
}

// 5. Sobres lacrados con campanita cálida y apertura sedosa
export function initLettersSection(letters = []) {
  const container = document.getElementById("letters-container");
  const modal = document.getElementById("letter-modal");
  const closeBtn = document.getElementById("letter-close-btn");
  const tagEl = document.getElementById("letter-modal-tag");
  const titleEl = document.getElementById("letter-modal-title");
  const bodyEl = document.getElementById("letter-modal-body");
  const signEl = document.getElementById("letter-modal-sign");

  if (!container || !modal) return;

  container.innerHTML = letters
    .map(
      (letter, idx) => `
        <button type="button" class="envelope-card stagger-card" style="--stagger: ${idx * 100}ms" data-letter-idx="${idx}" aria-label="Abrir sobre: ${letter.envelopeTitle}">
          <div class="envelope-flap" aria-hidden="true"></div>
          <div class="envelope-seal" aria-hidden="true">
            <span>${letter.sealText}</span>
          </div>
          <div class="envelope-body">
            <span class="envelope-tag">${letter.tag}</span>
            <h3 class="envelope-title">${letter.envelopeTitle}</h3>
            <p class="envelope-sub">${letter.envelopeSub}</p>
          </div>
        </button>
      `
    )
    .join("");

  function openLetter(letter, cardEl) {
    sfx.playEnvelopeOpen();
    cardEl.classList.add("is-opening");
    setTimeout(() => {
      tagEl.textContent = letter.tag;
      titleEl.textContent = letter.title;
      bodyEl.innerHTML = letter.paragraphs.map((p) => `<p>${p}</p>`).join("");
      signEl.textContent = letter.signature;
      modal.classList.remove("is-hidden");
      document.body.classList.add("modal-open");
    }, 360);
  }

  function closeLetter() {
    sfx.playSoftTap(440);
    modal.classList.add("is-hidden");
    document.body.classList.remove("modal-open");
    container.querySelectorAll(".envelope-card.is-opening").forEach((c) => {
      c.classList.remove("is-opening");
      c.classList.add("was-read");
    });
  }

  container.querySelectorAll(".envelope-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.letterIdx);
      const letter = letters[idx];
      if (letter) openLetter(letter, card);
    });
  });

  closeBtn.addEventListener("click", closeLetter);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLetter();
  });
}

// 6. Tarjeta dorada para raspar con el dedo con sonido táctil y arpegio al descubrir
export function initScratchCard(surprise) {
  const prizeEl = document.getElementById("scratch-prize-content");
  const canvas = document.getElementById("scratch-canvas");
  const resetBtn = document.getElementById("scratch-reset-btn");
  const card = document.getElementById("scratch-card");

  if (!prizeEl || !canvas || !card) return;

  prizeEl.innerHTML = `
    <span class="prize-eyebrow">${surprise.eyebrow}</span>
    <h4 class="prize-title">${surprise.title}</h4>
    <p class="prize-desc">${surprise.description}</p>
  `;

  const ctx = canvas.getContext("2d");
  let isDrawing = false;
  let revealed = false;

  function paintFoil() {
    revealed = false;
    canvas.classList.remove("is-cleared");
    card.classList.remove("is-revealed-glow");
    const rect = card.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(195, Math.floor(rect.height));
    canvas.width = w;
    canvas.height = h;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d4a238");
    grad.addColorStop(0.35, "#f5d77f");
    grad.addColorStop(0.68, "#72cfc4");
    grad.addColorStop(1, "#2f8699");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.moveTo(w * 0.15, 0);
    ctx.lineTo(w * 0.36, 0);
    ctx.lineTo(w * 0.12, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#081b26";
    ctx.font = "700 17px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ RASPA AQUÍ CON TU DEDO ✦", w / 2, h / 2 - 10);
    ctx.font = "500 13px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Sorpresa del 25 de Diciembre", w / 2, h / 2 + 16);
  }

  function scratchAt(clientX, clientY) {
    if (revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    sfx.playScratchBrush();
  }

  function checkProgress() {
    if (revealed) return;
    try {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clearPixels = 0;
      const step = 16;
      let totalSampled = 0;
      for (let i = 3; i < img.length; i += 4 * step) {
        totalSampled += 1;
        if (img[i] < 128) clearPixels += 1;
      }
      if (totalSampled > 0 && clearPixels / totalSampled > 0.45) {
        revealed = true;
        canvas.classList.add("is-cleared");
        card.classList.add("is-revealed-glow");
        sfx.playSparkleReveal();
      }
    } catch {
      // Ignorar si aún no tiene dimensiones
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
  });

  const endScratch = () => {
    if (!isDrawing) return;
    isDrawing = false;
    checkProgress();
  };

  canvas.addEventListener("pointerup", endScratch);
  canvas.addEventListener("pointercancel", endScratch);

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      sfx.playSoftTap(500);
      paintFoil();
    });
  }

  requestAnimationFrame(paintFoil);
}

// 7. Cascada suave al hacer scroll, botón de sonido y dock inferior
export function initScrollExperience() {
  const sfxBtn = document.getElementById("sfx-toggle-btn");
  const sfxLabel = document.getElementById("sfx-label");
  if (sfxBtn && sfxLabel) {
    sfxBtn.addEventListener("click", () => {
      const active = sfx.toggle();
      sfxBtn.classList.toggle("is-on", active);
      sfxLabel.textContent = active ? "Sonidos" : "Silencio";
    });
  }

  // Sonido delicado en los links de la barra inferior
  const dockLinks = Array.from(document.querySelectorAll(".dock-link"));
  dockLinks.forEach((link) => {
    link.addEventListener("click", () => sfx.playSoftTap(590));
  });

  const reveals = document.querySelectorAll(".reveal");
  const staggerCards = document.querySelectorAll(".stagger-card");

  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revObs.observe(el));

    const cardObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-card-visible");
            cardObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    staggerCards.forEach((card) => cardObs.observe(card));

    const targets = dockLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            dockLinks.forEach((l) =>
              l.classList.toggle("is-active", l.getAttribute("href") === id)
            );
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );
    targets.forEach((t) => navObs.observe(t));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
    staggerCards.forEach((c) => c.classList.add("is-card-visible"));
  }
}
