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
      id: "mom-1",
      date: "Recuerdo 01",
      title: "Una de las iniciales",
      image: "./assets/img/foto-01.jpg",
      backNote: "Una de las veces que fui a tu casa, nos sentamos en la sala y simplemente pasamos el día siendo nosotros mismos, maravilloso, ¿no?"
    },
    {
      id: "mom-2",
      date: "Recuerdo 02",
      title: "De las fotos que más recuerdo",
      image: "./assets/img/foto-02.jpg",
      backNote: "Amé tanto ese día, creo que de los días más felices vividos en el colegio fue este, te veías hermosa con tu pijama."
    },
    {
      id: "mom-3",
      date: "Recuerdo 03",
      title: "El primer viaje que hicimos juntos",
      image: "./assets/img/foto-03.jpg",
      backNote: "Experiencias únicas y esta; enriquecedor y maravilloso haber viajado con tu familia a tomar un poco de sol, te amo."
    },
    {
      id: "mom-4",
      date: "Recuerdo 04",
      title: "Un photoshoot único",
      image: "./assets/img/foto-04.jpg",
      backNote: "Una foto que simplemente salió porque estabas en tu espejo; en realidad no me arrepiento de ser tu novio, mi amor."
    },
    {
      id: "mom-5",
      date: "Recuerdo 05",
      title: "La primera vez",
      image: "./assets/img/foto-05.jpg",
      backNote: "Sí, la primera vez que pruebo un café de Juan Valdez; creo que te debo las gracias por mostrarme cosas que ahora amo y recuerdo como si fueras tú en cada una de ellas."
    },
    {
      id: "mom-6",
      date: "Recuerdo 06",
      title: "Vassar",
      image: "./assets/img/foto-06.jpg",
      backNote: "Nada que reprochar de este día; no hubo día más hermoso que haber compartido contigo un día tan lindo como lo fue Vassar."
    },
    {
      id: "mom-7-regalo",
      date: "Regalo Especial",
      title: "El inicio de todo",
      image: "./assets/img/foto-07.jpg",
      isFeaturedGift: true,
      backNote: "Poco recuerdas esto, yo sí por mi lado, lo recuerdo ferventemente; aquí inició todo, siendo un par de desconocidos que por cosas de la vida y casualidades que únicamente tú sabes cómo lo siento yo, llegaste, llegaste a cambiar mi vida y a hacerla menos pesada. Te doy infinitas gracias por ser quien eres y amarme de esa forma tan particular y genuina que tienes de amar, nunca dudes de quien te ama con todo su corazón. Te amo y te amaré por siempre mi vida. Feliz cumpleaños mi corazón hermosa."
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
