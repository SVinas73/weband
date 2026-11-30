import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { services } from '@/content/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/servicios',
    '/sobre-nosotros',
    '/resultados',
    '/opiniones',
    '/preguntas-frecuentes',
    '/contacto',
    '/reservar',
    '/politica-de-privacidad',
    '/terminos-y-condiciones',
  ]
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${site.url}/servicios/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
