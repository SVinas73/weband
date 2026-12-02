import type { MediaSlot } from './media'

/**
 * ─────────────────────────────────────────────────────────────
 *  SERVICIOS — editá precios, duraciones, textos e imágenes.
 *  `duration` (minutos) se usa en la agenda para calcular turnos.
 *  `slug` es la URL (/servicios/<slug>) y el ID en las reservas:
 *  no lo cambies si ya tenés reservas hechas con ese servicio.
 *
 *  Fotos: archivos en /public (maqpro.jpeg, maqnov.jpeg, pein.jpeg…).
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

// Fotos en alta definición subidas a /public
export const photos = {
  maqpro: { src: '/maqpro.jpeg', width: 1500, height: 2000, alt: 'Maquillaje profesional en tonos tierra y dorados', position: 'center 38%' },
  maqpro2: { src: '/maqpro2.jpeg', width: 1512, height: 2016, alt: 'Maquillaje de fiesta con sombras de colores', position: 'center 36%' },
  maqnov: { src: '/maqnov.jpeg', width: 1080, height: 1074, alt: 'Maquillaje para novia con labios rojos', position: '58% 45%' },
  pein: { src: '/pein.jpeg', width: 900, height: 1600, alt: 'Semirecogido con ondas y tocado de flores', position: 'center 30%' },
  pein2: { src: '/pein2.jpeg', width: 1500, height: 2000, alt: 'Ondas suaves en cabello largo', position: 'center 35%' },
} satisfies Record<string, MediaSlot>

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
      'Empiezo con un análisis de tu tipo de piel, tus facciones y el estilo del evento. A partir de ahí diseño un look que te represente: desde un acabado natural y luminoso hasta un maquillaje de noche más intenso.',
      'Trabajo con productos profesionales de alta gama, hipoalergénicos y de larga duración, con técnicas de preparación de piel que aseguran un resultado sin brillos indeseados ni cuarteado.',
    ],
    includes: [
      'Preparación e hidratación de la piel',
      'Diseño de cejas con producto',
      'Pestañas postizas en tira o individuales',
      'Sellado de larga duración',
      'Kit de retoque de labial',
    ],
    idealFor: ['Casamientos (invitadas)', 'Fiestas de 15', 'Graduaciones', 'Sesiones de fotos'],
    image: { ...photos.maqpro, label: 'Servicio — Maquillaje Profesional' },
    gallery: [photos.maqpro2, photos.maqnov, photos.pein2],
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
      'Elegimos juntas el peinado ideal según tu tipo de cabello, el vestido y el estilo del evento. Podés traer referencias: las adapto para que se vean auténticas en vos.',
      'Uso técnicas de fijación invisibles y productos texturizantes profesionales para lograr volumen, movimiento y una duración excepcional.',
    ],
    includes: [
      'Asesoría de estilo según vestido y rostro',
      'Lavado y preparación (si es necesario)',
      'Brushing, ondas o planchado',
      'Colocación de accesorios y tocados',
      'Fijación de larga duración',
    ],
    idealFor: ['Recogidos de fiesta', 'Ondas al agua', 'Semirecogidos románticos', 'Trenzas de diseño'],
    image: { ...photos.pein, label: 'Servicio — Peinados Elegantes' },
    gallery: [photos.pein2, photos.maqnov, photos.maqpro],
  },
  {
    slug: 'maquillaje-de-novia',
    name: 'Maquillaje para Novias',
    tagline: 'Un look inolvidable para tu gran día',
    category: 'Novias',
    icon: 'diamond',
    featured: true,
    duration: 120,
    price: 9500,
    summary: 'Una experiencia completa para que te sientas vos misma en tu mejor versión: prueba previa, diseño del look y acompañamiento el día de la boda.',
    description: [
      'El servicio para novias incluye una prueba previa donde definimos juntas el maquillaje y el peinado, ajustando cada detalle hasta que sea exactamente lo que soñás.',
      'El gran día llego con todo preparado para que vivas el momento con calma. Puedo trasladarme a tu casa, hotel o salón de fiesta.',
    ],
    includes: [
      'Prueba previa de maquillaje (y peinado si se contrata)',
      'Maquillaje de larga duración a prueba de lágrimas',
      'Pestañas premium',
      'Kit de retoque personalizado',
      'Opción de servicio a domicilio',
    ],
    idealFor: ['Boda civil', 'Boda religiosa', 'Boda de destino', 'Sesión pre-boda'],
    image: { ...photos.maqnov, label: 'Servicio — Maquillaje para Novias' },
    gallery: [photos.pein, photos.maqpro, photos.pein2],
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
      'El combo ideal para tu evento: diseño un look integral donde maquillaje y peinado dialogan entre sí y con tu vestuario.',
      'Si se preparan varias personas (madre de la novia, damas de honor, quinceañera y familia), organizo los horarios con anticipación para que todas estén listas a tiempo.',
    ],
    includes: [
      'Maquillaje profesional completo',
      'Peinado a elección',
      'Pestañas postizas',
      'Asesoría integral de look',
      'Organización de horarios para grupos',
    ],
    idealFor: ['Galas y fiestas', 'Madrinas y damas de honor', 'Quinceañeras', 'Aniversarios'],
    image: { ...photos.maqpro2, label: 'Servicio — Eventos Especiales' },
    gallery: [photos.maqpro, photos.pein, photos.maqnov],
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
      'Ideal para reservar entre 1 y 3 meses antes de la boda. Probamos texturas, tonos y estilos, y dejo registrado todo para replicarlo exacto el gran día.',
      'Si después contratás el servicio para novias completo, el valor de la prueba se descuenta.',
    ],
    includes: ['Consulta de estilo y referencias', 'Prueba de maquillaje completa', 'Registro fotográfico del look', 'Ajustes ilimitados en la sesión'],
    idealFor: ['Novias', 'Sesión pre-boda'],
    image: { ...photos.pein2, label: 'Servicio — Prueba de Novia' },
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
    image: { ...photos.maqpro, position: 'center 55%', label: 'Servicio — Maquillaje Social' },
    gallery: [],
  },
]

export const featuredServices = services.filter((s) => s.featured)

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

export const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]]

/**
 * Escenas de servicios del reel (portada y "Ver video"), en este orden.
 * `heroPosition`: encuadre de la foto dentro del cuadro vertical de la portada
 * (que tiene la forma del video), para que se vea la cara o el peinado.
 */
export const reelScenes = [
  { slug: 'maquillaje-profesional', photo: photos.maqpro, heroPosition: '64% 40%' },
  { slug: 'maquillaje-de-novia', photo: photos.maqnov, heroPosition: '62% 50%' },
  { slug: 'peinados-elegantes', photo: photos.pein, heroPosition: 'center' },
]
