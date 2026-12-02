import type { MediaSlot } from './media'

/**
 * GALERÍA DE RESULTADOS — "Belleza real, resultados reales".
 * Fotos subidas a /public. Para sumar más, copiá la imagen a /public
 * (o /public/media/resultados) y agregá una línea acá.
 * `ratio` = ancho / alto (ej. 0.75 vertical, 1 cuadrada, 1.33 horizontal).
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
    src: '/maqpro.jpeg',
    width: 1500,
    height: 2000,
    alt: 'Maquillaje profesional en tonos tierra y dorados',
    category: 'Maquillaje',
    ratio: 0.75,
    position: 'center 38%',
    title: 'Smokey dorado',
  },
  {
    src: '/pein.jpeg',
    width: 900,
    height: 1600,
    alt: 'Semirecogido con ondas y tocado de flores',
    category: 'Peinados',
    ratio: 0.5625,
    position: 'center 30%',
    title: 'Semirecogido con tocado',
  },
  {
    src: '/maqnov.jpeg',
    width: 1080,
    height: 1074,
    alt: 'Maquillaje para novia con labios rojos',
    category: 'Novias',
    ratio: 1,
    position: '58% 45%',
    title: 'Novia romántica',
  },
  {
    src: '/maqpro2.jpeg',
    width: 1512,
    height: 2016,
    alt: 'Maquillaje de fiesta con sombras de colores',
    category: 'Eventos',
    ratio: 0.75,
    position: 'center 36%',
    title: 'Color de fiesta',
  },
  {
    src: '/pein2.jpeg',
    width: 1500,
    height: 2000,
    alt: 'Ondas suaves en cabello largo',
    category: 'Peinados',
    ratio: 0.75,
    position: 'center 35%',
    title: 'Ondas suaves',
  },
]
