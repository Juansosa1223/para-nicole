import { siteData } from "./data.js";
import { initLiveCounters } from "./counter.js";
import { initIntroStory } from "./intro.js";
import {
  initCartulina3D,
  initSpotifySection,
  initMomentsSection,
  initLettersSection,
  initScratchCard,
  initScrollExperience
} from "./sections.js";
import {
  initSmoothParallaxRealms,
  initGhibliAmbientCanvas,
  initBayouKissFinale
} from "./ghibli-world.js";

document.addEventListener("DOMContentLoaded", () => {
  // Segundo botón en la tarjeta destacada del cortometraje en el Hero
  const replayLink = document.getElementById("replay-story-link");
  const replayBtn = document.getElementById("replay-story-btn");
  if (replayLink && replayBtn) {
    replayLink.addEventListener("click", () => replayBtn.click());
  }

  // Inicializar mundo continuo Ghibli + Parallax + Interacciones + Epílogo Evangeline
  initGhibliAmbientCanvas();
  initSmoothParallaxRealms();
  initLiveCounters(siteData);
  initIntroStory();
  initCartulina3D();
  initSpotifySection(siteData.songs);
  initMomentsSection(siteData.moments);
  initLettersSection(siteData.letters);
  initScratchCard(siteData.scratchSurprise);
  initBayouKissFinale();
  initScrollExperience();
});
