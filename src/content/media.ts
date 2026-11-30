/**
 * ─────────────────────────────────────────────────────────────
 *  IMÁGENES Y VIDEOS DEL SITIO
 * ─────────────────────────────────────────────────────────────
 *  Cómo reemplazar una imagen:
 *    1. Copiá tu foto a /public/media/<carpeta>/ (jpg, webp o avif).
 *    2. Si usás el MISMO nombre de archivo, no tenés que tocar nada.
 *       Si usás otro nombre, cambiá `src` acá abajo.
 *    3. Ajustá `position` (object-position CSS) para elegir el encuadre,
 *       ej: 'center 30%' sube el foco hacia la cara.
 *
 *  Si ponés `src: null`, el sitio muestra un placeholder elegante
 *  con el nombre del espacio para que sepas qué va ahí.
 *
 *  Las imágenes incluidas son PROVISORIAS (recortadas del mockup).
 *  Recomendado: fotos de al menos 2000px de ancho para el hero y
 *  1200px para el resto. Next.js las optimiza automáticamente.
 */

export type MediaSlot = {
  src: string | null
  alt: string
  /** object-position CSS para el encuadre */
  position?: string
  /** Etiqueta que se muestra si falta la imagen */
  label?: string
}

export type VideoSlot = {
  /** Archivo local en /public/media/video/ (mp4/webm). Tiene prioridad. */
  src: string | null
  /** Alternativa: URL de YouTube o Vimeo (ej. https://www.youtube.com/watch?v=XXXX) */
  embedUrl: string | null
  poster: string | null
  title: string
}

export const media = {
  hero: {
    src: '/media/hero/hero.jpg',
    alt: 'Novia con peinado recogido y maquillaje luminoso',
    position: '42% 22%',
    label: 'Hero — foto principal (horizontal, mín. 2000px)',
  },
  heroClients: [
    { src: '/media/hero/clienta-1.jpg', alt: 'Clienta feliz', label: 'Avatar clienta 1' },
    { src: '/media/hero/clienta-2.jpg', alt: 'Clienta feliz', label: 'Avatar clienta 2' },
    { src: '/media/hero/clienta-3.jpg', alt: 'Clienta feliz', label: 'Avatar clienta 3' },
    { src: '/media/hero/clienta-4.jpg', alt: 'Clienta feliz', label: 'Avatar clienta 4' },
  ],
  about: {
    src: '/media/sobre/estudio.jpg',
    alt: 'Maquilladora aplicando maquillaje a una novia en el estudio',
    position: '40% 40%',
    label: 'Sobre nosotros — foto del estudio trabajando',
  },
  aboutSecondary: {
    src: '/media/servicios/peinados-elegantes.jpg',
    alt: 'Detalle de peinado recogido',
    position: 'center 30%',
    label: 'Sobre nosotros — foto secundaria',
  },
  testimonials: {
    src: '/media/opiniones/opiniones.jpg',
    alt: 'Clienta sonriendo con peinado recogido',
    position: '60% 30%',
    label: 'Opiniones — foto de clienta',
  },
  bookingCta: {
    src: '/media/reservar/flor.jpg',
    alt: 'Flor blanca sobre piedras, ambiente spa',
    position: '70% 40%',
    label: 'Reservá tu cita — foto decorativa',
  },
  pageHero: {
    servicios: { src: '/media/resultados/resultado-01.jpg', alt: 'Peinado y maquillaje profesional', position: 'center 30%' },
    sobre: { src: '/media/sobre/estudio.jpg', alt: 'Andrea García trabajando en el estudio', position: '35% 40%' },
    resultados: { src: '/media/resultados/resultado-02.jpg', alt: 'Resultado de maquillaje y peinado', position: 'center 30%' },
    opiniones: { src: '/media/opiniones/opiniones.jpg', alt: 'Clienta feliz', position: '65% 30%' },
    faq: { src: '/media/reservar/flor.jpg', alt: 'Detalle floral', position: 'center' },
    contacto: { src: '/media/resultados/resultado-04.jpg', alt: 'Clienta sonriente', position: 'center 25%' },
    reservar: { src: '/media/hero/hero.jpg', alt: 'Novia', position: '45% 25%' },
  } satisfies Record<string, MediaSlot>,

  /** Equipo (página Sobre nosotros) */
  team: [
    { src: null, alt: 'Fundadora y maquilladora principal', label: 'Foto equipo 1 (vertical)' },
    { src: null, alt: 'Estilista de peinados', label: 'Foto equipo 2 (vertical)' },
    { src: null, alt: 'Maquilladora', label: 'Foto equipo 3 (vertical)' },
  ] as MediaSlot[],

  /** Video del botón "Ver video" del hero */
  heroVideo: {
    src: null, // ej: '/media/video/presentacion.mp4'
    embedUrl: null, // ej: 'https://www.youtube.com/watch?v=XXXXXXXX'
    poster: '/media/hero/hero.jpg',
    title: 'Conocé a Andrea García',
  } satisfies VideoSlot,
} satisfies Record<string, unknown>
