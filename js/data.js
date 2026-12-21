// Centro de contenido personalizable de la Landing de Nicole
// Aquí podemos cambiar o añadir en segundos tus links reales de Spotify, fotos y textos de cartas.

export const siteData = {
  recipientName: "Nicole",
  senderName: "Juan",

  // Día 1 de cada mes como fecha oficial de meses/años
  relationshipStartDate: { year: 2023, month: 9, day: 1 },
  // Momento exacto del «Sí» (31 de agosto a las 7:21 a. m. hora Colombia) para el segundero vivo
  exactProposalISO: "2023-08-31T07:21:00-05:00",
  // Medianoche de su cumpleaños y Navidad
  birthdayISO: "2026-12-25T00:00:00-05:00",

  // CAPÍTULO I: Canciones con Vinilo interactivo + Código escaneable de Spotify
  songs: [
    {
      id: "cancion-1",
      number: "01",
      tag: "Pista I · Para escucharte cerca",
      title: "Es Verdad",
      artist: "Daniel, Me Estás Matando",
      color: "#c95b56",
      note: "Cada vez que suena me acuerdo de cuando pasamos de hablar «solo por tareas» a no querer dejar de hablar en todo el día.",
      coverImage: "./assets/spotify-qrs/cover-01.jpg",
      qrImage: "./assets/spotify-qrs/spotify-01.jpg",
      spotifyUrl: ""
    },
    {
      id: "cancion-2",
      number: "02",
      tag: "Pista II · 31 de Agosto · 7:21 a. m.",
      title: "Nuestra Segunda Canción",
      artist: "Escanea el código en Spotify",
      color: "#e0b63b",
      note: "Para escuchar pensando en aquella mañana de la cartulina desplegable, tu chocolatina derretida y tu «sí».",
      coverImage: "./assets/spotify-qrs/cover-02.jpg",
      qrImage: "./assets/spotify-qrs/spotify-02.jpg",
      spotifyUrl: ""
    },
    {
      id: "cancion-3",
      number: "03",
      tag: "Pista III · 25 de Diciembre · Para Ti",
      title: "Nuestra Tercera Canción",
      artist: "Escanea el código en Spotify",
      color: "#c97b7e",
      note: "Porque hoy cumples años tú, mi amor hermosa, y quería que esta canción quedara guardada aquí para siempre.",
      coverImage: "./assets/spotify-qrs/cover-03.jpg",
      qrImage: "./assets/spotify-qrs/spotify-03.jpg",
      spotifyUrl: ""
    }
  ],

  // CAPÍTULO II: Polaroids interactivas (giran 180° al tocarlas)
  // Si luego agregas una foto real en ./assets/img/foto1.jpg, basta con ponerla en `image` y reemplaza la ilustración.
  moments: [
    {
      id: "mom-7mo",
      date: "7.º Grado",
      title: "Dos compañeros equis",
      image: "",
      sceneKey: "grade7",
      backNote: "Yo ya sabía perfecto quién eras tú en el salón, aunque tú vivías en tu mundo sin mirar nada que no te interesara en lo más mínimo."
    },
    {
      id: "mom-8vo",
      date: "8.º Grado · Messenger",
      title: "Bebesote & Mi Hippie Fav",
      image: "",
      sceneKey: "grade8",
      backNote: "Según nosotros hablábamos netamente para pedirnos tareas, pero el corazón amarillo en nuestros apodos del chat decía otra cosa."
    },
    {
      id: "mom-11mayo",
      date: "Mayo · 11.º Grado",
      title: "De mejores amigos a encantado",
      image: "",
      sceneKey: "grade11_may",
      backNote: "Volvimos a coincidir cuando tenía que ser. Entre tanta charla y tanta risa, ya me estabas empezando a encantar de verdad."
    },
    {
      id: "mom-escoba",
      date: "Miércoles · 3:40 p. m.",
      title: "La misión de la escoba",
      image: "",
      sceneKey: "august_kiss",
      backNote: "Fuimos por una escoba y tomé el impulso de robarte un beso. Tu «creo que no me molestaría» en WhatsApp todavía me saca una sonrisa."
    },
    {
      id: "mom-31ago",
      date: "31 de Agosto · 7:21 a. m.",
      title: "«Voltéate y no me mires»",
      image: "",
      sceneKey: "august_31",
      backNote: "Me hiciste darme la vuelta mientras veías la cartulina desplegable y tu chocolatina derretida, hasta escuchar tu «¡Ya!» y tu «Sí»."
    },
    {
      id: "mom-25dic",
      date: "Cada Día 1 · Hoy 25 Dic",
      title: "Más de tres años contigo",
      image: "",
      sceneKey: "december_25",
      backNote: "Celebrando cada primero de mes nuestra decisión de estar juntos, y hoy celebrando tu vida y esta Navidad a tu lado."
    }
  ],

  // CAPÍTULO III: Sobres lacrados interactivos
  letters: [
    {
      id: "carta-cumple",
      sealText: "25.12",
      tag: "Carta I · Tu Cumpleaños",
      envelopeTitle: "Para tu cumpleaños, Nicole",
      envelopeSub: "Ábrela hoy 25 de diciembre",
      title: "Feliz cumpleaños, mi amor hermosa",
      paragraphs: [
        "Hoy el calendario marca Navidad para todo el mundo, pero para mí el 25 de diciembre es, ante todo, el día en que naciste tú.",
        "Quería hacerte un regalo que no se quedara quieto en una repisa: un lugar al que puedas entrar desde tu teléfono cuando quieras recordar de dónde venimos, desde aquel salón de séptimo grado hasta la mujer increíble con la que hoy comparto mis días.",
        "Gracias por tu risa, por tus ojos verdes que me siguen encantando igual o más que en once, y por caminar conmigo más de tres años."
      ],
      signature: "Con todo mi amor, Juan"
    },
    {
      id: "carta-navidad",
      sealText: "NAVIDAD",
      tag: "Carta II · Nuestra Navidad",
      envelopeTitle: "Para esta Navidad juntos",
      envelopeSub: "Un sobre para cerrar el año contigo",
      title: "Mi mejor regalo de diciembre",
      paragraphs: [
        "Si aquel miércoles a las 3:40 de la tarde, cuando fuimos por esa escoba, alguien me hubiera dicho todo lo que íbamos a construir juntos, me habría vuelto a lanzar sin pensarlo dos veces.",
        "Que esta Navidad y este nuevo año nos encuentren sumando muchos más días primero de mes, más canciones nuestras y más historias para seguir llenando esta página."
      ],
      signature: "Siempre tuyo, tu Bebesote"
    },
    {
      id: "carta-futuro",
      sealText: "DÍA 1",
      tag: "Carta III · Para cualquier día",
      envelopeTitle: "Ábrela cuando quieras sonreír",
      envelopeSub: "Para leer hoy o cualquier primero de mes",
      title: "De aquella cartulina a lo que viene",
      paragraphs: [
        "Aquel 31 de agosto a las 7:21 de la mañana me hiciste voltear para no verte mientras mirabas tu cartulina desplegable y tu chocolatina derretida.",
        "Esta vez sí quiero verte sonreír mientras recorres cada rincón de esta página. Te amo muchísimo, Nicole."
      ],
      signature: "Juan · Día 1 de cada mes"
    }
  ],

  // CAPÍTULO IV: Sorpresa oculta bajo la tarjeta dorada para raspar con el dedo
  scratchSurprise: {
    eyebrow: "Vale oficial · 25 de Diciembre",
    title: "Cita + Chocolatina Derretida",
    description: "Válido por un plan especial de cumpleaños elegido por ti, todos los besos que quieras (sin excusa de ir por una escoba) y tu chocolatina derretida exactamente como te gusta."
  }
};
