/**
 * ─────────────────────────────────────────────────────────────
 *  Datos del negocio — EDITÁ ESTE ARCHIVO con tu información real.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Andrea García',
  tagline: 'Maquillaje y Peinados',
  fullName: 'Andrea García · Maquillaje y Peinados',
  description:
    'Estudio de maquillaje y peinados para eventos. Novias, fiestas y ocasiones especiales con un servicio profesional, personalizado y de excelencia.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'es-UY',

  contact: {
    // Número en formato internacional, sin espacios ni símbolos (para WhatsApp).
    whatsapp: '59899000000',
    phoneDisplay: '+598 99 000 000',
    email: 'hola@andreagarcia.com',
    address: 'Calle Ejemplo 1234',
    city: 'Montevideo, Uruguay',
    // Link a Google Maps de tu estudio.
    mapsUrl: 'https://maps.google.com/?q=Montevideo',
  },

  /** Horario visible en el sitio (la agenda real se configura desde /admin). */
  hoursDisplay: [
    { days: 'Lunes a viernes', hours: '9:00 – 20:00' },
    { days: 'Sábados', hours: '8:00 – 18:00' },
    { days: 'Domingos', hours: 'Solo eventos con reserva' },
  ],

  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    tiktok: '',
  },

  stats: {
    happyClients: '+1.000',
    rating: 5,
    yearsExperience: 10,
    events: '+1.500',
  },

  currency: { code: 'UYU', locale: 'es-UY' },
} as const

/** Identidad de marca (logotipo oficial en /public/brand). */
export const brand = {
  name: 'Andrea García',
  subtitle: 'Maquillaje y Peinados',
  logo: '/brand/logo-andrea-garcia.png',
  logoEmail: '/brand/logo-email.png',
} as const

export const whatsappLink = (text?: string) => `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mainNav = [
  { label: 'Servicios', href: '/servicios', hasMenu: true },
  { label: 'Sobre nosotros', href: '/sobre-nosotros' },
  { label: 'Resultados', href: '/resultados' },
  { label: 'Opiniones', href: '/opiniones' },
  { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
  { label: 'Contacto', href: '/contacto' },
] as const

export const legalNav = [
  { label: 'Política de privacidad', href: '/politica-de-privacidad' },
  { label: 'Términos y condiciones', href: '/terminos-y-condiciones' },
] as const

export function formatPrice(value: number | null | undefined) {
  if (value == null) return 'A consultar'
  return new Intl.NumberFormat(site.currency.locale, {
    style: 'currency',
    currency: site.currency.code,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} min`
  return m ? `${h} h ${m} min` : `${h} h`
}
