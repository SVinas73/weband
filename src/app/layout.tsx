import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import './globals.css'
import { newsreader, dmSans } from './fonts'
import { site } from '@/content/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} — Maquillaje y peinados para eventos`,
    template: `%s · ${site.fullName}`,
  },
  description: site.description,
  applicationName: site.fullName,
  keywords: ['maquillaje', 'peinados', 'novias', 'maquillaje de novia', 'eventos', 'Andrea García', 'maquilladora', 'peinadora'],
  openGraph: {
    type: 'website',
    locale: 'es_UY',
    siteName: site.fullName,
    title: `${site.fullName} — Tu belleza, nuestro arte`,
    description: site.description,
    images: [{ url: '/media/hero/hero.jpg', width: 1180, height: 930, alt: site.fullName }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: '#f8f0ea',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Leer el nonce fuerza el render dinámico (necesario para la CSP con nonce).
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <html lang="es" className={`${newsreader.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
