// Controlador Mobile-First del video introductorio animado (MP4 60 fps con sonido)
import { sfx } from "./audio-fx.js";

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function initIntroStory() {
  const modal = document.getElementById("story-modal");
  const video = document.getElementById("intro-video");
  if (!modal || !video) return;

  const startLayer = document.getElementById("video-start-layer");
  const startBtn = document.getElementById("video-start-btn");
  const endLayer = document.getElementById("video-end-layer");
  const enterBtn = document.getElementById("story-enter-btn");
  const replayInlineBtn = document.getElementById("video-replay-inline-btn");
  const skipBtn = document.getElementById("story-skip-btn");
  const replayCoverBtn = document.getElementById("replay-story-btn");

  const progressTrack = document.getElementById("video-progress-track");
  const progressFill = document.getElementById("video-progress-fill");
  const timecodeEl = document.getElementById("video-timecode");
  const muteBtn = document.getElementById("video-mute-btn");
  const toggleBtn = document.getElementById("video-toggle-btn");
  const hudBottom = document.getElementById("video-hud-bottom");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeColor(isOpen) {
    if (metaTheme) {
      metaTheme.setAttribute("content", isOpen ? "#071e2a" : "#74bce0");
    }
  }

  function updateTimeUI() {
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 87.92;
    const cur = video.currentTime || 0;
    const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
    progressFill.style.width = `${pct.toFixed(2)}%`;
    timecodeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  }

  function updateToggleUI() {
    toggleBtn.textContent = video.paused ? "Reproducir" : "Pausar";
  }

  async function playWithSoundFrom(seconds = null) {
    sfx.unlock();
    if (seconds !== null) {
      video.currentTime = seconds;
    }
    video.muted = false;
    muteBtn.textContent = "Sonido ON";
    startLayer.classList.add("is-hidden");
    endLayer.classList.add("is-hidden");
    hudBottom.classList.remove("is-hidden");

    try {
      await video.play();
    } catch {
      startLayer.classList.remove("is-hidden");
    }
    updateToggleUI();
  }

  function togglePlayPause() {
    if (!startLayer.classList.contains("is-hidden")) {
      playWithSoundFrom(0);
      return;
    }
    if (!endLayer.classList.contains("is-hidden")) {
      playWithSoundFrom(0);
      return;
    }
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
    updateToggleUI();
  }

  function closeIntro() {
    video.pause();
    sfx.playVinylOpen(true); // Acorde cálido de bienvenida al entrar a la landing
    modal.classList.add("is-hidden");
    document.body.classList.remove("modal-open");
    syncThemeColor(false);
    try {
      sessionStorage.setItem("nicole_video_seen", "1");
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
  }

  function openIntroAndPlay() {
    modal.classList.remove("is-hidden");
    document.body.classList.add("modal-open");
    syncThemeColor(true);
    playWithSoundFrom(0);
  }

  async function openEnvelopeAndPlay() {
    sfx.unlock();
    sfx.playEnvelopeOpen();
    startBtn.classList.add("is-opening");

    video.currentTime = 0;
    video.muted = false;
    muteBtn.textContent = "Sonido ON";
    endLayer.classList.add("is-hidden");
    hudBottom.classList.remove("is-hidden");

    try {
      await video.play();
    } catch {
      startBtn.classList.remove("is-opening");
      return;
    }
    updateToggleUI();

    setTimeout(() => {
      startLayer.classList.add("is-hidden");
      startBtn.classList.remove("is-opening");
    }, 420);
  }

  startBtn.addEventListener("click", openEnvelopeAndPlay);
  video.addEventListener("click", togglePlayPause);
  toggleBtn.addEventListener("click", togglePlayPause);

  muteBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? "Sonido OFF" : "Sonido ON";
  });

  video.addEventListener("loadedmetadata", updateTimeUI);
  video.addEventListener("timeupdate", updateTimeUI);
  video.addEventListener("play", updateToggleUI);
  video.addEventListener("pause", updateToggleUI);

  video.addEventListener("ended", () => {
    progressFill.style.width = "100%";
    hudBottom.classList.add("is-hidden");
    endLayer.classList.remove("is-hidden");
  });

  progressTrack.addEventListener("click", (e) => {
    const rect = progressTrack.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 87.92;
    video.currentTime = ratio * dur;
    endLayer.classList.add("is-hidden");
    updateTimeUI();
  });

  enterBtn.addEventListener("click", closeIntro);
  skipBtn.addEventListener("click", closeIntro);
  replayInlineBtn.addEventListener("click", () => playWithSoundFrom(0));

  if (replayCoverBtn) {
    replayCoverBtn.addEventListener("click", openIntroAndPlay);
  }

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("is-hidden")) return;
    if (e.key === " ") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "Escape") {
      closeIntro();
    }
  });

  let seen = false;
  try {
    seen = sessionStorage.getItem("nicole_video_seen") === "1";
  } catch {
    seen = false;
  }

  if (seen) {
    modal.classList.add("is-hidden");
    syncThemeColor(false);
  } else {
    document.body.classList.add("modal-open");
    hudBottom.classList.add("is-hidden");
    syncThemeColor(true);
    updateTimeUI();
  }
}
