// Sticker minimalista estilo Flork auténtico (Juan gordito con mullet corto y gafas + Nicole con cabello largo liso y ojos verdes)
export function getHeroVignetteSVG() {
  return `
    <svg viewBox="0 0 260 154" class="doodle-svg" role="img" aria-label="Flork Juan y Nicole">
      <!-- Sombra suave en la base -->
      <ellipse cx="130" cy="142" rx="94" ry="7" fill="rgba(114, 207, 196, 0.2)" />

      <!-- Corazón amarillo central -->
      <g class="svg-float" transform="translate(130, 24)">
        <path d="M0 6 C-6 -2, -16 0, -16 9 C-16 17, 0 26, 0 26 C0 26, 16 17, 16 9 C16 0, 6 -2, 0 6 Z"
          fill="#ffd23f" stroke="#11151a" stroke-width="2.7" stroke-linejoin="round" />
      </g>

      <!-- FLORK JUAN (izquierda: media blanca gordita, gafas y mullet corto) -->
      <g transform="translate(80, 56)">
        <!-- Cola corta trasera del mullet -->
        <path d="M-26 4 L-40 16 L-30 20 L-38 31 L-21 27 Z" fill="#2b1a11" stroke="#11151a" stroke-width="2.8" stroke-linejoin="round" />
        <!-- Cuerpo continuo tipo media blanca Flork (gordito) -->
        <path d="M-35 84 C-39 52, -33 18, -26 -2 C-21 -18, -9 -26, 5 -26 C19 -26, 29 -16, 32 2 C36 24, 39 54, 35 84 Z"
          fill="#ffffff" stroke="#11151a" stroke-width="3.3" stroke-linejoin="round" />
        <!-- Mechones cortos arriba del mullet -->
        <path d="M-25 -10 C-25 -24, -12 -33, 4 -33 C17 -33, 27 -25, 28 -11 L20 -16 L13 -11 L5 -18 L-4 -12 L-13 -18 L-20 -12 Z"
          fill="#2b1a11" stroke="#11151a" stroke-width="2.7" stroke-linejoin="round" />
        <!-- Mejillas rosadas Flork -->
        <circle cx="-11" cy="5" r="5.5" fill="#ff8fa3" opacity="0.72" />
        <circle cx="22" cy="5" r="5.5" fill="#ff8fa3" opacity="0.72" />
        <!-- Gafas y ojitos Flork -->
        <rect x="-13" y="-8" width="14" height="10.5" rx="3" fill="#eaf8ff" stroke="#11151a" stroke-width="2.5" />
        <rect x="7" y="-8" width="14" height="10.5" rx="3" fill="#eaf8ff" stroke="#11151a" stroke-width="2.5" />
        <line x1="1" y1="-3" x2="7" y2="-3" stroke="#11151a" stroke-width="2.5" />
        <line x1="-13" y1="-4" x2="-26" y2="-3" stroke="#11151a" stroke-width="2.4" />
        <circle cx="-5.5" cy="-2.8" r="2.3" fill="#11151a" />
        <circle cx="14.5" cy="-2.8" r="2.3" fill="#11151a" />
        <!-- Boca Flork alta pegadita a los ojos -->
        <path d="M0 5 Q5 11 10 5" fill="none" stroke="#11151a" stroke-width="2.6" stroke-linecap="round" />
        <!-- Bracitos tubo blancos Flork -->
        <path d="M-26 36 C-41 44, -41 58, -28 60" fill="#ffffff" stroke="#11151a" stroke-width="3.1" stroke-linecap="round" />
        <path d="M26 36 C39 40, 46 45, 52 46" fill="none" stroke="#11151a" stroke-width="9" stroke-linecap="round" />
        <path d="M23 35 C38 39, 45 45, 52 46" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
      </g>

      <!-- FLORK NICOLE (derecha: media blanca, cabello largo liso y ojos verdes) -->
      <g transform="translate(180, 58)">
        <!-- Cabello largo y liso detrás -->
        <path d="M-26 -8 L-32 62 L32 62 L26 -8 Z" fill="#24150e" stroke="#11151a" stroke-width="2.9" stroke-linejoin="round" />
        <!-- Cuerpo continuo tipo media blanca Flork -->
        <path d="M-26 82 C-28 52, -25 18, -22 -1 C-19 -17, -10 -25, 0 -25 C11 -25, 20 -17, 23 1 C26 20, 28 52, 26 82 Z"
          fill="#ffffff" stroke="#11151a" stroke-width="3.3" stroke-linejoin="round" />
        <!-- Mejillas rosadas Flork -->
        <circle cx="-14" cy="4" r="5" fill="#ff8fa3" opacity="0.72" />
        <circle cx="10" cy="4" r="5" fill="#ff8fa3" opacity="0.72" />
        <!-- Ojos Flork verdes con pestañitas -->
        <circle cx="-10" cy="-3" r="3.8" fill="#26b378" stroke="#11151a" stroke-width="1.8" />
        <circle cx="6" cy="-3" r="3.8" fill="#26b378" stroke="#11151a" stroke-width="1.8" />
        <circle cx="-10.5" cy="-3" r="1.5" fill="#11151a" />
        <circle cx="5.5" cy="-3" r="1.5" fill="#11151a" />
        <circle cx="-11.3" cy="-4.2" r="0.9" fill="#ffffff" />
        <circle cx="4.7" cy="-4.2" r="0.9" fill="#ffffff" />
        <path d="M-13 -6.5 L-16 -9 M9 -6.5 L12 -9" stroke="#11151a" stroke-width="2" stroke-linecap="round" />
        <!-- Boca Flork alta cerca a los ojos -->
        <path d="M-6 5 Q-2 10 3 5" fill="none" stroke="#11151a" stroke-width="2.5" stroke-linecap="round" />
        <!-- Mechones largos y lisos al frente -->
        <path d="M0 -26 C-14 -26, -24 -16, -25 -1 L-28 54 L-20 54 L-18 -4 C-15 -14, -8 -19, 0 -19 C8 -19, 15 -14, 18 -4 L20 54 L28 54 L25 -1 C24 -16, 14 -26, 0 -26 Z"
          fill="#24150e" stroke="#11151a" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Bracitos tubo blancos Flork -->
        <path d="M22 35 C35 42, 35 55, 24 57" fill="#ffffff" stroke="#11151a" stroke-width="3" stroke-linecap="round" />
        <path d="M-22 34 C-35 38, -42 43, -48 44" fill="none" stroke="#11151a" stroke-width="8.6" stroke-linecap="round" />
        <path d="M-19 33 C-34 37, -41 43, -48 44" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" />
      </g>
    </svg>
  `;
}

// Marco fotográfico limpio y elegante mientras se cargan las fotos reales de Juan y Nicole
export function getPhotoPlaceholderHTML(slotNumber, suggestedFile) {
  return `
    <div class="photo-slot-placeholder">
      <div class="photo-slot-icon" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="3"></rect>
          <circle cx="8.5" cy="9.5" r="1.5"></circle>
          <path d="M21 15l-4.5-4.5a2 2 0 0 0-2.8 0L6 18"></path>
        </svg>
      </div>
      <span class="photo-slot-label">Foto ${slotNumber}</span>
      <code class="photo-slot-file">assets/img/${suggestedFile}</code>
    </div>
  `;
}
