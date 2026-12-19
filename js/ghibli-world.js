// Motor visual continuo: Parallax multicapa Studio Ghibli + Aves/Pétalos/Luciérnagas + Escena viva del beso bajo Evangeline
import { sfx } from "./audio-fx.js";

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// 1. Parallax suave con amortiguación orgánica (0% CPU cuando está quieto)
export function initSmoothParallaxRealms() {
  const realms = Array.from(document.querySelectorAll(".ghibli-realm")).map((el) => ({
    el,
    img: el.querySelector(".realm-art-img"),
    dividers: Array.from(el.querySelectorAll(".realm-divider-svg"))
  }));

  if (!realms.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  let targetScroll = window.scrollY;
  let smoothScroll = targetScroll;
  let rafId = null;

  const updateTransforms = () => {
    smoothScroll += (targetScroll - smoothScroll) * 0.12;
    const vh = window.innerHeight || 800;

    for (const item of realms) {
      const rect = item.el.getBoundingClientRect();
      // Compensar diferencia entre scroll real y amortiguado
      const delta = targetScroll - smoothScroll;
      const top = rect.top + delta;
      const height = rect.height || vh;

      // Solo calcular reinos cercanos al viewport
      if (top > vh * 1.4 || top + height < -vh * 0.4) continue;

      const centerOffset = (top + height * 0.5 - vh * 0.5) / vh;
      const clamped = clamp(centerOffset, -1.25, 1.25);

      if (item.img) {
        const py = clamped * -52;
        item.img.style.setProperty("--py", `${py.toFixed(2)}px`);
      }

      for (const div of item.dividers) {
        const fgY = clamped * 22;
        div.style.setProperty("--fg-y", `${fgY.toFixed(2)}px`);
      }
    }

    if (Math.abs(targetScroll - smoothScroll) > 0.35) {
      rafId = requestAnimationFrame(updateTransforms);
    } else {
      smoothScroll = targetScroll;
      rafId = null;
    }
  };

  const onScroll = () => {
    targetScroll = window.scrollY;
    if (!rafId) {
      rafId = requestAnimationFrame(updateTransforms);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateTransforms();
}

// 2. Ecosistema ambiental vivo reactivo a la altura del recorrido:
//    Cielo Ghibli (aves blancas + semillas al viento) -> Cascada/Atardecer (polen dorado) -> Pantano (luciérnagas)
export function initGhibliAmbientCanvas() {
  const canvas = document.getElementById("ambient-sky");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  let scrollRatio = 0;

  const updateScrollRatio = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollRatio = clamp(window.scrollY / maxScroll, 0, 1);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateScrollRatio();
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", updateScrollRatio, { passive: true });

  // Bandada lejana de aves blancas estilo Studio Ghibli / Notosan
  const birds = Array.from({ length: 7 }, (_, i) => ({
    x: (i * 0.16 + 0.08) % 1.1,
    y: 0.12 + (i % 4) * 0.055 + (i * 0.012),
    speed: 0.00022 + (i % 3) * 0.00006,
    span: 7 + (i % 3) * 2.5,
    flapSpeed: 0.0042 + (i % 3) * 0.0008,
    phase: i * 1.35
  }));

  // Semillas / pétalos / motas de luz / luciérnagas según la altura del viaje
  const motes = Array.from({ length: 38 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.5 + (i % 4) * 0.75,
    vx: (i % 2 === 0 ? 1 : -1) * (0.00008 + (i % 3) * 0.00004),
    vy: 0.00016 + (i % 4) * 0.00007,
    phase: i * 0.85
  }));

  const drawBird = (bx, by, span, flap, alpha) => {
    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.65;
    ctx.lineCap = "round";
    ctx.beginPath();
    // Ala izquierda
    ctx.moveTo(bx - span, by - flap * span * 0.52);
    ctx.quadraticCurveTo(bx - span * 0.45, by - span * 0.28 - flap * 2, bx, by);
    // Ala derecha
    ctx.quadraticCurveTo(bx + span * 0.45, by - span * 0.28 - flap * 2, bx + span, by - flap * span * 0.52);
    ctx.stroke();
    ctx.restore();
  };

  const render = (time) => {
    ctx.clearRect(0, 0, w, h);

    // A) Aves Ghibli en el cielo superior (visibles en el Hero y desvaneciéndose al bajar a la cascada)
    const birdAlpha = clamp(1 - scrollRatio * 3.2, 0, 1) * 0.72;
    if (birdAlpha > 0.02) {
      for (const b of birds) {
        b.x += b.speed;
        if (b.x > 1.12) b.x = -0.12;
        const bx = b.x * w;
        const by = b.y * h + Math.sin(time * 0.0008 + b.phase) * 9 - scrollRatio * 90;
        const flap = Math.sin(time * b.flapSpeed + b.phase);
        drawBird(bx, by, b.span, flap, birdAlpha);
      }
    }

    // B) Transición continua de partículas:
    //    0.0-0.45: semillas blancas Ghibli -> 0.45-0.7: polen dorado -> 0.7-1.0: luciérnagas del pantano
    const nightMix = clamp((scrollRatio - 0.52) / 0.35, 0, 1);
    const sunsetMix = clamp(1 - Math.abs(scrollRatio - 0.48) * 3.2, 0, 1);

    for (const m of motes) {
      m.x += m.vx + Math.sin(time * 0.0005 + m.phase) * 0.00008;
      m.y -= m.vy;
      if (m.y < -0.04) m.y = 1.04;
      if (m.x > 1.04) m.x = -0.04;
      if (m.x < -0.04) m.x = 1.04;

      const px = m.x * w + Math.sin(time * 0.0009 + m.phase) * 14;
      const py = m.y * h;
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.0024 + m.phase);

      if (nightMix > 0.25) {
        // Luciérnaga cálida bioluminiscente estilo La Princesa y el Sapo
        const glowR = m.r * (3.6 + pulse * 2.2);
        const aGlow = (0.14 + pulse * 0.24) * nightMix;
        const grad = ctx.createRadialGradient(px, py, 0.5, px, py, glowR);
        grad.addColorStop(0, `rgba(255, 245, 190, ${(aGlow * 2.1).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255, 214, 92, ${aGlow.toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 214, 92, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Semilla de diente de león / brisa Ghibli en el día y atardecer
        const rCol = Math.round(235 + sunsetMix * 20);
        const gCol = Math.round(248 - sunsetMix * 18);
        const bCol = Math.round(252 - sunsetMix * 65);
        const alpha = 0.22 + pulse * 0.2;
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

// 3. Escena viva del beso final inspirado en La Princesa y el Sapo (Evangeline & Ray + Luciérnagas + Agua)
export function initBayouKissFinale() {
  const stage = document.getElementById("bayou-kiss-stage");
  const canvas = document.getElementById("bayou-kiss-canvas");
  const wishBtn = document.getElementById("evangeline-wish-btn");
  const vowCard = document.getElementById("evangeline-vow-card");

  if (!stage || !canvas) return;
  const ctx = canvas.getContext("2d");

  let cw = 0;
  let ch = 0;
  let isVisible = false;
  let wishEnergy = 0; // 0 en reposo -> 1 cuando Nicole enciende la magia del beso
  let swirlParticles = [];

  // Coordenadas exactas sobre princess-frog-05-kiss-finale.jpg
  const EVANGELINE = { x: 0.552, y: 0.114 };
  const RAY = { x: 0.593, y: 0.150 };
  const REFLECT_E = { x: 0.548, y: 0.935 };
  const REFLECT_R = { x: 0.588, y: 0.953 };
  const KISS_CENTER = { x: 0.5, y: 0.31 };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = rect.width;
    ch = rect.height;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Luciérnagas permanentes del pantano orbitando suavemente a Juan y Nicole y los nenúfares
  const fireflies = Array.from({ length: 36 }, (_, i) => ({
    angle: (i / 36) * Math.PI * 2,
    rx: 0.14 + (i % 5) * 0.055,
    ry: 0.09 + (i % 4) * 0.045,
    cx: 0.5 + ((i % 3) - 1) * 0.06,
    cy: i < 22 ? 0.39 : 0.76,
    speed: (i % 2 === 0 ? 1 : -1) * (0.00042 + (i % 4) * 0.00014),
    size: 2.1 + (i % 3) * 0.9,
    phase: i * 0.9
  }));

  function spawnSwirlBurst() {
    wishEnergy = 1;
    stage.classList.add("is-magic-lit");
    if (vowCard) vowCard.classList.add("is-glowing");

    // Espiral ascendente de luciérnagas doradas desde el beso hacia Evangeline y Ray
    for (let i = 0; i < 56; i++) {
      swirlParticles.push({
        t: -i * 0.014,
        speed: 0.0085 + Math.random() * 0.0045,
        dir: i % 2 === 0 ? 1 : -1,
        spread: 0.04 + Math.random() * 0.14,
        size: 2.2 + Math.random() * 2.4,
        seafoam: i % 5 === 0
      });
    }

    setTimeout(() => {
      stage.classList.remove("is-magic-lit");
    }, 3600);
  }

  function triggerWish(withSound = true) {
    resize();
    if (withSound) {
      sfx.playEvangelineWish();
    }
    spawnSwirlBurst();
  }

  stage.addEventListener("click", () => triggerWish(true));
  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerWish(true);
    }
  });
  if (wishBtn) {
    wishBtn.addEventListener("click", () => triggerWish(true));
  }

  const drawStarGleam = (nx, ny, radius, alpha, rot = 0) => {
    const x = nx * cw;
    const y = ny * ch;

    const halo = ctx.createRadialGradient(x, y, 0.5, x, y, radius);
    halo.addColorStop(0, `rgba(255, 252, 230, ${Math.min(1, alpha * 1.1).toFixed(3)})`);
    halo.addColorStop(0.35, `rgba(255, 222, 125, ${(alpha * 0.55).toFixed(3)})`);
    halo.addColorStop(1, "rgba(255, 215, 100, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = `rgba(255, 250, 224, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-radius * 0.72, 0);
    ctx.lineTo(radius * 0.72, 0);
    ctx.moveTo(0, -radius * 0.72);
    ctx.lineTo(0, radius * 0.72);
    ctx.stroke();
    ctx.restore();
  };

  const renderBayou = (time) => {
    if (isVisible && cw > 0 && ch > 0) {
      ctx.clearRect(0, 0, cw, ch);
      wishEnergy = Math.max(0, wishEnergy - 0.006);

      // 1) Destello vivo sobre Evangeline y Ray + su reflejo en el agua del pantano
      const pE = 0.65 + 0.35 * Math.sin(time * 0.0026);
      const pR = 0.65 + 0.35 * Math.sin(time * 0.0026 + 1.1);
      const boost = 1 + wishEnergy * 0.85;

      drawStarGleam(EVANGELINE.x, EVANGELINE.y, 26 * boost, (0.42 + 0.25 * pE) * boost, Math.sin(time * 0.0005) * 0.08);
      drawStarGleam(RAY.x, RAY.y, 19 * boost, (0.36 + 0.22 * pR) * boost, -Math.sin(time * 0.0005) * 0.08);

      // Ondas suaves de luz en el reflejo del agua bajo el puente
      for (const ref of [REFLECT_E, REFLECT_R]) {
        const rx = ref.x * cw + Math.sin(time * 0.003 + ref.x * 10) * 2.5;
        const ry = ref.y * ch;
        ctx.strokeStyle = `rgba(255, 228, 140, ${(0.22 + wishEnergy * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 14 + Math.sin(time * 0.004) * 4, 3.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 2) Luciérnagas vivas flotando alrededor del puente y los nenúfares
      for (const f of fireflies) {
        const ang = f.angle + time * f.speed;
        const fx = (f.cx + Math.cos(ang) * f.rx) * cw;
        const fy = (f.cy + Math.sin(ang * 1.3 + f.phase) * f.ry) * ch;
        const blink = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(time * 0.0032 + f.phase), 2);
        const rad = f.size * (3.2 + blink * 2 + wishEnergy * 1.6);

        const fg = ctx.createRadialGradient(fx, fy, 0.4, fx, fy, rad);
        fg.addColorStop(0, `rgba(255, 252, 220, ${(0.85 * blink).toFixed(3)})`);
        fg.addColorStop(0.4, `rgba(255, 212, 88, ${(0.45 * blink).toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 212, 88, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fx, fy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3) Espiral mágica del beso cuando Nicole activa el deseo a Evangeline
      if (swirlParticles.length > 0) {
        const active = [];
        for (const sp of swirlParticles) {
          sp.t += sp.speed;
          if (sp.t > 1) continue;
          active.push(sp);
          if (sp.t < 0) continue;

          const prog = sp.t;
          const spiralAngle = prog * Math.PI * 4.2 * sp.dir;
          const radiusX = Math.sin(prog * Math.PI) * sp.spread * cw;
          const sx =
            (KISS_CENTER.x + (EVANGELINE.x - KISS_CENTER.x) * prog) * cw +
            Math.cos(spiralAngle) * radiusX;
          const sy =
            (KISS_CENTER.y + (EVANGELINE.y - KISS_CENTER.y) * prog * 0.92) * ch +
            Math.sin(spiralAngle) * radiusX * 0.35;

          const alpha = Math.sin(prog * Math.PI);
          const r = sp.size * (2.6 + alpha * 2.4);
          const colInner = sp.seafoam ? "210, 255, 245" : "255, 252, 220";
          const colMid = sp.seafoam ? "114, 225, 210" : "255, 212, 92";

          const sg = ctx.createRadialGradient(sx, sy, 0.4, sx, sy, r);
          sg.addColorStop(0, `rgba(${colInner}, ${(0.95 * alpha).toFixed(3)})`);
          sg.addColorStop(0.45, `rgba(${colMid}, ${(0.55 * alpha).toFixed(3)})`);
          sg.addColorStop(1, `rgba(${colMid}, 0)`);
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        swirlParticles = active;
      }
    }

    requestAnimationFrame(renderBayou);
  };

  if ("IntersectionObserver" in window) {
    let firstAutoGlow = false;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            resize();
            if (!firstAutoGlow && entry.intersectionRatio >= 0.45) {
              firstAutoGlow = true;
              triggerWish(false); // Bienvenida luminosa silenciosa al descubrir el cuadro por primera vez
            }
          }
        });
      },
      { threshold: [0.05, 0.45] }
    );
    obs.observe(stage);
  } else {
    isVisible = true;
  }

  requestAnimationFrame(renderBayou);
}
