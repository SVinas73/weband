/**
 * ─────────────────────────────────────────────────────────────
 *  IMÁGENES Y VIDEOS DEL SITIO
 * ─────────────────────────────────────────────────────────────
 *  Cómo reemplazar una imagen:
 *    1. Copiá tu foto a /public (o /public/media/<carpeta>/).
 *    2. Cambiá `src` acá abajo (o usá el mismo nombre de archivo).
 *    3. Poné `width` y `height` con la resolución REAL del archivo (px):
 *       el sitio nunca muestra una foto más grande que su tamaño original,
 *       así no pierde definición. Si el espacio es más grande, la foto se
 *       muestra a su tamaño real con bordes difuminados.
 *    4. `position` (object-position CSS) elige el encuadre, ej. 'center 30%'.
 *
 *  Si ponés `src: null`, el sitio muestra un placeholder elegante
 *  con el nombre del espacio para que sepas qué va ahí.
 */

export type MediaSlot = {
  src: string | null
  alt: string
  /** Resolución real del archivo en px (evita mostrarla más grande que el original) */
  width?: number
  height?: number
  /** object-position CSS para el encuadre */
  position?: string
  /** Etiqueta que se muestra si falta la imagen */
  label?: string
}

export type VideoSlot = {
  /** Archivo local (mp4/webm). Si se define, "Ver video" lo reproduce en lugar del reel. */
  src: string | null
  /** Alternativa: URL de YouTube o Vimeo (ej. https://www.youtube.com/watch?v=XXXX) */
  embedUrl: string | null
  poster: string | null
  title: string
}

export const media = {
  heroClients: [
    { src: '/media/hero/clienta-1.jpg', alt: 'Clienta feliz', width: 120, height: 120, label: 'Avatar clienta 1' },
    { src: '/media/hero/clienta-2.jpg', alt: 'Clienta feliz', width: 120, height: 120, label: 'Avatar clienta 2' },
    { src: '/media/hero/clienta-3.jpg', alt: 'Clienta feliz', width: 120, height: 120, label: 'Avatar clienta 3' },
    { src: '/media/hero/clienta-4.jpg', alt: 'Clienta feliz', width: 120, height: 120, label: 'Avatar clienta 4' },
  ],
  about: {
    src: '/media/sobre/estudio.jpg',
    alt: 'Maquilladora aplicando maquillaje a una novia en el estudio',
    width: 1040,
    height: 516,
    position: '40% 40%',
    label: 'Sobre mí — foto trabajando',
  },
  aboutSecondary: {
    src: '/pein.jpeg',
    alt: 'Detalle de peinado recogido',
    width: 900,
    height: 1600,
    position: 'center 30%',
    label: 'Sobre mí — foto secundaria',
  },
  testimonials: {
    src: '/media/opiniones/opiniones.jpg',
    alt: 'Clienta sonriendo con peinado recogido',
    width: 486,
    height: 344,
    position: '60% 30%',
    label: 'Opiniones — foto de clienta',
  },
  /** "Tu próxima versión, empieza acá" (home y franjas de reserva) */
  bookingCta: {
    src: '/agenda.jpg',
    alt: 'Agenda abierta sobre mármol con una flor blanca',
    width: 2752,
    height: 1536,
    position: '42% 55%',
    label: 'Reservá tu cita — agenda',
  },
  pageHero: {
    servicios: { src: '/pein2.jpeg', alt: 'Ondas suaves en cabello largo', width: 1500, height: 2000, position: 'center 30%' },
    sobre: { src: '/media/sobre/estudio.jpg', alt: 'Andrea García trabajando en el estudio', width: 1040, height: 516, position: '35% 40%' },
    resultados: { src: '/maqpro2.jpeg', alt: 'Maquillaje de fiesta con sombras de colores', width: 1512, height: 2016, position: 'center 35%' },
    opiniones: { src: '/maqnov.jpeg', alt: 'Clienta con maquillaje para novia', width: 1080, height: 1074, position: '58% 45%' },
    contacto: { src: '/contacto.jpg', alt: 'Íconos de WhatsApp, Instagram, email y teléfono', width: 2752, height: 1536, position: 'center' },
    reservar: { src: '/maqpro.jpeg', alt: 'Maquillaje profesional', width: 1500, height: 2000, position: 'center 38%' },
  } satisfies Record<string, MediaSlot>,

  /** Video de fondo del encabezado de "Preguntas frecuentes" */
  faqVideo: {
    src: '/preguntasfrecuentes.mp4',
    poster: '/media/video/preguntasfrecuentes-poster.jpg',
    width: 1920,
    height: 1080,
  },

  /**
   * Reel de la portada (hero) y del botón "Ver video":
   * primero el video, después las fotos de servicios (ver `reelScenes` en services.ts).
   *
   * Es la versión HD de /videoelegible.mp4 (480×848): se agrandó cuadro por
   * cuadro con súper-resolución (Real-ESRGAN) a 1200×2120 (900×1590 para
   * celular y 1920×3392 para pantallas Retina o muy grandes), con el mismo audio, para que se vea nítido aunque ocupe toda la
   * portada. El original sigue en /public.
   */
  reelVideo: {
    src: '/media/hd/videoelegible-hd.mp4',
    /** Versión para celular (900×1590): misma nitidez en pantalla, archivo más liviano */
    srcMobile: '/media/hd/videoelegible-hd-mobile.mp4',
    /** Versión para pantallas Retina o muy grandes (1920×3392) */
    srcUHD: '/media/hd/videoelegible-uhd.mp4',
    poster: '/media/hd/videoelegible-hd-poster.jpg',
    width: 1200,
    height: 2120,
    /** Encuadre del video dentro de la portada (object-position) */
    heroPosition: 'center 36%',
  },

  /** Si cargás un video propio completo, "Ver video" lo reproduce en lugar del reel. */
  heroVideo: {
    src: null, // ej: '/media/video/presentacion.mp4'
    embedUrl: null, // ej: 'https://www.youtube.com/watch?v=XXXXXXXX'
    poster: '/media/video/videoelegible-poster.jpg',
    title: 'Conocé a Andrea García',
  } satisfies VideoSlot,
} satisfies Record<string, unknown>
