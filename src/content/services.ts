import type { MediaSlot } from './media'

/**
 * ─────────────────────────────────────────────────────────────
 *  SERVICIOS — editá precios, duraciones, textos e imágenes.
 *  `duration` (minutos) se usa en la agenda para calcular turnos.
 *  `slug` es la URL (/servicios/<slug>) y el ID en las reservas:
 *  no lo cambies si ya tenés reservas hechas con ese servicio.
 * ─────────────────────────────────────────────────────────────
 */

export type ServiceIcon = 'palette' | 'hair' | 'diamond' | 'star' | 'heart' | 'sparkle'

export type Service = {
  slug: string
  name: string
  tagline: string
  category: 'Maquillaje' | 'Peinados' | 'Novias' | 'Eventos'
  icon: ServiceIcon
  featured: boolean
  duration: number
  price: number | null
  summary: string
  description: string[]
  includes: string[]
  idealFor: string[]
  image: MediaSlot
  gallery: MediaSlot[]
}

export const services: Service[] = [
  {
    slug: 'maquillaje-profesional',
    name: 'Maquillaje Profesional',
    tagline: 'Para eventos, bodas y ocasiones especiales',
    category: 'Maquillaje',
    icon: 'palette',
    featured: true,
    duration: 75,
    price: 3200,
    summary: 'Un maquillaje a medida que resalta tus rasgos naturales, pensado para durar impecable toda la noche y lucir perfecto en fotos.',
    description: [
      'Comenzamos con un análisis de tu tipo de piel, tus facciones y el estilo del evento. A partir de ahí diseñamos un look que te represente: desde un acabado natural y luminoso hasta un maquillaje de noche más intenso.',
      'Trabajamos con productos profesionales de alta gama, hipoalergénicos y de larga duración, con técnicas de preparación de piel que aseguran un resultado sin brillos indeseados ni cuarteado.',
    ],
    includes: [
      'Preparación e hidratación de la piel',
      'Diseño de cejas con producto',
      'Pestañas postizas en tira o individuales',
      'Sellado de larga duración',
      'Kit de retoque de labial',
    ],
    idealFor: ['Casamientos (invitadas)', 'Fiestas de 15', 'Graduaciones', 'Sesiones de fotos'],
    image: {
      src: '/media/servicios/maquillaje-profesional.jpg',
      alt: 'Aplicación de maquillaje profesional con brocha',
      position: 'center 30%',
      label: 'Servicio — Maquillaje Profesional',
    },
    gallery: [
      { src: '/media/resultados/resultado-03.jpg', alt: 'Detalle de ojos maquillados', position: 'center' },
      { src: '/media/servicios/eventos-especiales.jpg', alt: 'Maquillaje de noche', position: 'center 30%' },
      { src: '/media/resultados/resultado-02.jpg', alt: 'Maquillaje natural luminoso', position: 'center 30%' },
    ],
  },
  {
    slug: 'peinados-elegantes',
    name: 'Peinados Elegantes',
    tagline: 'Estilos sofisticados y duraderos',
    category: 'Peinados',
    icon: 'hair',
    featured: true,
    duration: 60,
    price: 2800,
    summary: 'Recogidos, semirecogidos, ondas y trenzas de diseño. Peinados que se mantienen firmes y naturales desde la ceremonia hasta el último baile.',
    description: [
      'Elegimos juntas el peinado ideal según tu tipo de cabello, el vestido y el estilo del evento. Podés traer referencias: las adaptamos para que se vean auténticas en vos.',
      'Utilizamos técnicas de fijación invisibles y productos texturizantes profesionales para lograr volumen, movimiento y una duración excepcional.',
    ],
    includes: [
      'Asesoría de estilo según vestido y rostro',
      'Lavado y preparación (si es necesario)',
      'Brushing, ondas o planchado',
      'Colocación de accesorios y tocados',
      'Fijación de larga duración',
    ],
    idealFor: ['Recogidos de fiesta', 'Ondas al agua', 'Semirecogidos románticos', 'Trenzas de diseño'],
    image: {
      src: '/media/servicios/peinados-elegantes.jpg',
      alt: 'Peinado recogido elegante',
      position: 'center 30%',
      label: 'Servicio — Peinados Elegantes',
    },
    gallery: [
      { src: '/media/resultados/resultado-01.jpg', alt: 'Recogido con ondas', position: 'center 30%' },
      { src: '/media/opiniones/opiniones.jpg', alt: 'Recogido bajo', position: '65% 30%' },
      { src: '/media/resultados/resultado-04.jpg', alt: 'Semirecogido', position: 'center 25%' },
    ],
  },
  {
    slug: 'maquillaje-de-novia',
    name: 'Maquillaje de Novia',
    tagline: 'Un look inolvidable para tu gran día',
    category: 'Novias',
    icon: 'diamond',
    featured: true,
    duration: 120,
    price: 9500,
    summary: 'Una experiencia completa para que te sientas vos misma en tu mejor versión: prueba previa, diseño del look y acompañamiento el día de la boda.',
    description: [
      'El servicio de novia incluye una prueba previa donde definimos juntas el maquillaje y el peinado, ajustando cada detalle hasta que sea exactamente lo que soñás.',
      'El gran día llegamos con todo preparado para que vivas el momento con calma. Podemos trasladarnos a tu casa, hotel o salón de fiesta.',
    ],
    includes: [
      'Prueba previa de maquillaje (y peinado si se contrata)',
      'Maquillaje de larga duración a prueba de lágrimas',
      'Pestañas premium',
      'Kit de retoque personalizado',
      'Opción de servicio a domicilio',
    ],
    idealFor: ['Boda civil', 'Boda religiosa', 'Boda de destino', 'Sesión pre-boda'],
    image: {
      src: '/media/servicios/maquillaje-de-novia.jpg',
      alt: 'Novia con maquillaje luminoso y aros de cristal',
      position: 'center 30%',
      label: 'Servicio — Maquillaje de Novia',
    },
    gallery: [
      { src: '/media/hero/hero.jpg', alt: 'Novia con recogido', position: '45% 25%' },
      { src: '/media/resultados/resultado-04.jpg', alt: 'Novia sonriendo con ramo', position: 'center 25%' },
      { src: '/media/resultados/resultado-01.jpg', alt: 'Novia de perfil', position: 'center 30%' },
    ],
  },
  {
    slug: 'eventos-especiales',
    name: 'Eventos Especiales',
    tagline: 'Brillá en cada momento',
    category: 'Eventos',
    icon: 'star',
    featured: true,
    duration: 120,
    price: 5600,
    summary: 'Maquillaje y peinado en un mismo servicio para fiestas, galas, aniversarios y celebraciones donde querés brillar de principio a fin.',
    description: [
      'El combo ideal para tu evento: diseñamos un look integral donde maquillaje y peinado dialogan entre sí y con tu vestuario.',
      'También armamos propuestas para grupos (madre de la novia, damas de honor, quinceañera y familia) coordinando horarios para que todas estén listas a tiempo.',
    ],
    includes: ['Maquillaje profesional completo', 'Peinado a elección', 'Pestañas postizas', 'Asesoría integral de look', 'Coordinación para grupos'],
    idealFor: ['Galas y fiestas', 'Madrinas y damas de honor', 'Quinceañeras', 'Aniversarios'],
    image: {
      src: '/media/servicios/eventos-especiales.jpg',
      alt: 'Maquillaje de fiesta con aros brillantes',
      position: 'center 30%',
      label: 'Servicio — Eventos Especiales',
    },
    gallery: [
      { src: '/media/resultados/resultado-02.jpg', alt: 'Look de fiesta con ondas', position: 'center 30%' },
      { src: '/media/servicios/maquillaje-de-novia.jpg', alt: 'Maquillaje luminoso', position: 'center 30%' },
      { src: '/media/resultados/resultado-01.jpg', alt: 'Recogido de fiesta', position: 'center 30%' },
    ],
  },
  {
    slug: 'prueba-de-novia',
    name: 'Prueba de Novia',
    tagline: 'Diseñamos juntas tu look ideal',
    category: 'Novias',
    icon: 'heart',
    featured: false,
    duration: 90,
    price: 3500,
    summary: 'Una sesión dedicada a probar y ajustar tu maquillaje y peinado de novia con tiempo, sin apuros y con todas tus referencias.',
    description: [
      'Ideal para reservar entre 1 y 3 meses antes de la boda. Probamos texturas, tonos y estilos, y dejamos registrado todo para replicarlo exacto el gran día.',
      'Si después contratás el servicio de novia completo, el valor de la prueba se descuenta.',
    ],
    includes: ['Consulta de estilo y referencias', 'Prueba de maquillaje completa', 'Registro fotográfico del look', 'Ajustes ilimitados en la sesión'],
    idealFor: ['Novias', 'Sesión pre-boda'],
    image: {
      src: '/media/resultados/resultado-04.jpg',
      alt: 'Novia sonriendo durante la prueba',
      position: 'center 25%',
      label: 'Servicio — Prueba de Novia',
    },
    gallery: [],
  },
  {
    slug: 'maquillaje-social',
    name: 'Maquillaje Social',
    tagline: 'Natural, fresco y luminoso',
    category: 'Maquillaje',
    icon: 'sparkle',
    featured: false,
    duration: 50,
    price: 2400,
    summary: 'Un maquillaje de día, liviano y favorecedor para reuniones, entrevistas, fotos o simplemente para sentirte increíble.',
    description: ['Piel glow, mirada definida y labios naturales. Un look rápido pero cuidado al detalle, con productos que respetan tu piel.'],
    includes: ['Preparación de piel', 'Maquillaje natural', 'Pestañas en máscara o individuales'],
    idealFor: ['Eventos de día', 'Entrevistas', 'Fotos de perfil'],
    image: {
      src: '/media/resultados/resultado-03.jpg',
      alt: 'Detalle de maquillaje de ojos natural',
      position: 'center',
      label: 'Servicio — Maquillaje Social',
    },
    gallery: [],
  },
]

export const featuredServices = services.filter((s) => s.featured)

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

export const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]]
