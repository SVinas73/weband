import type { MediaSlot } from './media'

/**
 * GALERÍA DE RESULTADOS — agregá tantas fotos como quieras.
 * `ratio` = ancho / alto (ej. 0.8 vertical, 1.25 horizontal). Se usa
 * en el carrusel de la home y en la grilla de /resultados.
 */
export type GalleryCategory = 'Novias' | 'Eventos' | 'Maquillaje' | 'Peinados'

export type GalleryItem = MediaSlot & {
  category: GalleryCategory
  ratio: number
  title?: string
}

export const galleryCategories: GalleryCategory[] = ['Novias', 'Eventos', 'Maquillaje', 'Peinados']

export const gallery: GalleryItem[] = [
  {
    src: '/media/resultados/resultado-01.jpg',
    alt: 'Recogido romántico con ondas',
    category: 'Peinados',
    ratio: 1.29,
    position: 'center 30%',
    title: 'Recogido romántico',
  },
  {
    src: '/media/resultados/resultado-02.jpg',
    alt: 'Ondas glam y maquillaje de noche',
    category: 'Eventos',
    ratio: 1.22,
    position: 'center 30%',
    title: 'Glam de noche',
  },
  {
    src: '/media/resultados/resultado-03.jpg',
    alt: 'Detalle de ojos ahumados en tonos cálidos',
    category: 'Maquillaje',
    ratio: 0.92,
    position: 'center',
    title: 'Smokey cálido',
  },
  {
    src: '/media/resultados/resultado-04.jpg',
    alt: 'Novia sonriente con semirecogido',
    category: 'Novias',
    ratio: 0.91,
    position: 'center 25%',
    title: 'Novia natural',
  },
  { src: '/media/hero/hero.jpg', alt: 'Novia con recogido y aros de perlas', category: 'Novias', ratio: 1.27, position: '45% 25%', title: 'Novia clásica' },
  {
    src: '/media/servicios/maquillaje-de-novia.jpg',
    alt: 'Piel luminosa y aros de cristal',
    category: 'Maquillaje',
    ratio: 1.15,
    position: 'center 30%',
    title: 'Glow luminoso',
  },
  {
    src: '/media/servicios/peinados-elegantes.jpg',
    alt: 'Moño bajo texturizado',
    category: 'Peinados',
    ratio: 1.15,
    position: 'center 30%',
    title: 'Moño texturizado',
  },
  {
    src: '/media/servicios/eventos-especiales.jpg',
    alt: 'Maquillaje de fiesta con delineado',
    category: 'Eventos',
    ratio: 1.15,
    position: 'center 30%',
    title: 'Fiesta',
  },
  {
    src: '/media/opiniones/opiniones.jpg',
    alt: 'Clienta feliz con recogido bajo',
    category: 'Peinados',
    ratio: 1.41,
    position: '65% 30%',
    title: 'Recogido bajo',
  },
  {
    src: '/media/servicios/maquillaje-profesional.jpg',
    alt: 'Aplicación de iluminador',
    category: 'Maquillaje',
    ratio: 1.15,
    position: 'center 30%',
    title: 'Iluminado',
  },
]
