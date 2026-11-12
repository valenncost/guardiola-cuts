/*
  ============================================================
  GUARDIOLA CUTS · DATOS DE LA WEB
  ============================================================
  Acá está todo lo que se puede cambiar sin tocar el diseño.
  Cambiá lo que está entre comillas y guardá el archivo.
  Ojo: no borres las comas ni las llaves { } [ ].
*/
window.CONFIG = {

  /* ---------- MODO MUESTRA ----------
     true  = el botón de WhatsApp NO le escribe a Ale: muestra una vista previa del mensaje.
             (Sirve para mostrar la web en el portfolio sin que la gente le escriba de verdad.)
     false = funciona normal y abre WhatsApp.
     También se activa sola si la dirección termina en ?muestra  */
  modoMuestra: false,

  /* ---------- EL NEGOCIO ---------- */
  negocio: {
    nombre: "Guardiola Cuts",
    barbero: "Alejandro Guardiola",
    apodo: "Ale",                                   // cómo lo nombra la web ("Ale te responde")
    direccion: "Av. Alem y 1ro de Mayo",
    ciudad: "Bahía Blanca",
    provincia: "Buenos Aires",
    whatsapp: "5492915095501",                      // sin +, sin espacios ni guiones
    telefonoVisible: "+54 291 509-5501",            // como se lee en pantalla
    instagram: { usuario: "@guardiolacuts", url: "https://instagram.com/guardiolacuts" },
    instagramPersonal: { usuario: "@_aleguardiola", url: "https://instagram.com/_aleguardiola" },
    tiktok: { usuario: "@guardiolacuts", url: "https://www.tiktok.com/@guardiolacuts" }
  },

  /* ---------- EL CORTE Y EL PRECIO ----------
     precio: solo el número, sin puntos ni $.
     duracion: en minutos. También define cada cuánto hay turnos.  */
  corte: {
    nombre: "Corte",
    precio: 15000,
    duracion: 45,
    aclaracion: "Solo cortes, sin barba"
  },

  /* ---------- DÍAS Y HORARIOS ----------
     dias: qué días se atiende. 0 = domingo, 1 = lunes, 2 = martes ... 6 = sábado.
     apertura / cierre: hay un turno cada 45 min (la duración del corte) desde la apertura,
     y el último es el que termina antes del cierre. Con 10 a 17 h: 10:00, 10:45 ... 16:00.
     diasAMostrar: cuántos días para adelante se pueden reservar.
     cerrados: fechas puntuales sin atención (feriados, vacaciones). Formato "AAAA-MM-DD".  */
  horarios: {
    dias: [2, 3, 4, 5, 6],
    apertura: "10:00",
    cierre: "17:00",
    texto: "Martes a sábado, 10 a 17 h",
    textoCerrado: "Domingo y lunes, cerrado",
    diasAMostrar: 14,
    cerrados: [
      // "2026-12-25",
    ]
  },

  /* ---------- TEXTOS DE LA WEB ---------- */
  textos: {
    hero: {
      titulo: ["Cortes de hombre", "en Bahía Blanca."],     // cada renglón va por separado
      bajada: "Martes a sábado, de 10 a 17 h · Solo con turno"
    },
    cortes: {
      titulo: "Cortes",
      bajada: "Los últimos que hice. Tocá una para verla grande.",
      masEnInstagram: "Hay más en Instagram"
    },
    antesDespues: {
      titulo: "Antes y después",
      bajada: "Arrastrá la barra para comparar."
    },
    turnos: {
      titulo: "Sacá tu turno",
      bajada: "Elegí día y horario, y me llega por WhatsApp.",
      aclaracion: "Te confirmo por WhatsApp."
    },
    tarjeta: {
      titulo: "Tarjeta de fidelidad",
      texto: "Cada corte suma un sello. Al 4°, 50% off. Al 8°, gratis.",
      pedila: "Pedila en la barbería."
    },
    detras: {
      titulo: "TikTok",
      texto: "Subo videos de la barbería."
    },
    donde: {
      titulo: "Dónde queda",
      bajada: "Atiendo solo con turno."
    }
  },

  /* ---------- MENSAJE DE WHATSAPP ----------
     saludo: primer renglón del mensaje del turno.
     consulta: el mensaje de los otros botones de WhatsApp (para preguntar algo).  */
  mensajeWhatsApp: {
    saludo: "¡Hola Ale! Quiero sacar un turno 💈",
    consulta: "¡Hola Ale! Te quería hacer una consulta."
  },

  /* ---------- VIDEOS ----------
     Verticales, sin audio, cortitos. "poster" es la foto que se ve mientras carga.  */
  videos: {
    hero: { src: "img/videos/giro-1.mp4", poster: "img/videos/giro-1.webp" },
    detras: { src: "img/videos/giro-2.mp4", poster: "img/videos/giro-2.webp" }
  },

  /* ---------- FOTOS DE CORTES ----------
     Fotos verticales (ideal 960 x 1280) en la carpeta img/cortes/.
     "alt" describe la foto para quien no la puede ver.
     Para sumar una, copiá un renglón y cambiá el nombre del archivo.  */
  fotosCortes: [
    { src: "img/cortes/corte-1.webp", alt: "Corte terminado, visto de perfil y de atrás" },
    { src: "img/cortes/corte-2.webp", alt: "Corte terminado en la barbería" },
    { src: "img/cortes/corte-3.webp", alt: "Corte terminado en la barbería" },
    { src: "img/cortes/corte-4.webp", alt: "Corte con degradé en la nuca, visto de costado" },
    { src: "img/cortes/corte-5.webp", alt: "Corte terminado en la barbería" },
    { src: "img/cortes/corte-6.webp", alt: "Corte terminado en la barbería" },
    { src: "img/cortes/corte-7.webp", alt: "Corte terminado en la barbería" }
  ],

  /* ---------- ANTES Y DESPUÉS ----------
     Mientras esté vacío [], la sección no aparece.
     Cada par son dos fotos con el MISMO encuadre, guardadas en img/antes-despues/.
     Ejemplo (sacale las // para activarlo):
       { antes: "img/antes-despues/juan-antes.jpg", despues: "img/antes-despues/juan-despues.jpg", texto: "Taper con textura arriba" },  */
  antesDespues: [
  ],

  /* ---------- TARJETA DE FIDELIDAD ---------- */
  fidelidad: {
    premio1: { linea1: "Corte", linea2: "50% OFF" },   // al 4° sello
    premio2: { linea1: "Corte", linea2: "GRATIS" }     // al 8° sello
  },

  /* ---------- CRÉDITO ---------- */
  credito: { texto: "Web hecha por Cono", url: "https://instagram.com/cono.agency" }
};
