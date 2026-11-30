import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { FaqExplorer } from '@/components/sections/FaqExplorer'
import { ArrowRight, WhatsApp } from '@/components/ui/Icons'
import { media } from '@/content/media'
import { faqs } from '@/content/faqs'
import { whatsappLink } from '@/content/site'

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Respuestas sobre reservas, cancelaciones, servicios a domicilio, novias, productos y medios de pago.',
}

export default async function FaqPage() {
  const { headers } = await import('next/headers')
  const nonce = (await headers()).get('x-nonce') ?? undefined
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <PageHero
        eyebrow="Preguntas frecuentes"
        title={
          <Lines
            lines={[
              'Resolvemos',
              <em key="e" className="font-[300] italic">
                tus dudas
              </em>,
            ]}
          />
        }
        description="Todo lo que necesitás saber antes de tu cita. Si no encontrás tu respuesta, escribinos."
        image={media.pageHero.faq}
        crumbs={[{ label: 'Preguntas frecuentes' }]}
      />
      <section className="bg-cream py-[clamp(48px,5vw,96px)]">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          <FaqExplorer />
          <aside className="card-surface h-fit p-8 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
            <h2 className="font-serif text-[26px] leading-tight text-ink">¿Te quedó alguna duda?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-cocoa">Escribinos y te respondemos a la brevedad.</p>
            <div className="mt-6 grid gap-3">
              <a href={whatsappLink('¡Hola Andrea! Tengo una consulta.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <WhatsApp size={17} /> WhatsApp
              </a>
              <Link href="/contacto" className="btn btn-outline w-full">
                Formulario de contacto <ArrowRight size={14} className="btn-arrow" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
