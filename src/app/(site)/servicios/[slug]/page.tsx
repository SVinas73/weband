import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { Media } from '@/components/ui/Media'
import { ServiceCard } from '@/components/home/ServiceCard'
import { ArrowRight, Check, Clock, Sparkle, WhatsApp } from '@/components/ui/Icons'
import { getService, services } from '@/content/services'
import { faqs } from '@/content/faqs'
import { formatDuration, formatPrice, whatsappLink } from '@/content/site'
import { FaqList } from '@/components/sections/FaqList'

export async function generateMetadata({ params }: PageProps<'/servicios/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return { title: s.name, description: s.summary, openGraph: { images: s.image.src ? [s.image.src] : [] } }
}

export default async function ServicioPage({ params }: PageProps<'/servicios/[slug]'>) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()
  const related = services.filter((x) => x.slug !== s.slug && x.featured).slice(0, 3)
  const relatedFaqs = faqs.filter((f) => f.category === 'Servicios' || (s.category === 'Novias' && f.category === 'Novias')).slice(0, 5)
  const [first, ...rest] = s.name.split(' ')

  return (
    <>
      <PageHero
        eyebrow={s.category}
        title={
          <Lines
            lines={[
              first,
              <em key="e" className="font-[300] italic">
                {rest.join(' ')}
              </em>,
            ]}
          />
        }
        description={s.summary}
        image={s.image}
        crumbs={[{ label: 'Servicios', href: '/servicios' }, { label: s.name }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/reservar?servicio=${s.slug}`} className="btn btn-primary">
            Reservar este servicio <ArrowRight size={15} className="btn-arrow" />
          </Link>
          <div className="flex items-center gap-5 pl-2 text-sm text-cocoa">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-bronze" /> {formatDuration(s.duration)}
            </span>
            <span>
              Desde <strong className="font-medium text-ink">{formatPrice(s.price)}</strong>
            </span>
          </div>
        </div>
      </PageHero>

      <section className="bg-cream py-[clamp(56px,6vw,110px)]">
        <div className="container-x grid gap-[clamp(32px,5vw,96px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow" data-reveal="fade">
              El servicio
            </p>
            <div className="mt-5 space-y-5 text-[clamp(16px,1.15vw,18px)] leading-[1.75] text-cocoa" data-reveal="up">
              {s.description.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            {s.idealFor.length > 0 && (
              <div className="mt-10" data-reveal="up">
                <h2 className="font-serif text-2xl text-ink">Ideal para</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.idealFor.map((x) => (
                    <li key={x} className="rounded-full border border-line bg-cream-50 px-4 py-2 text-sm text-cocoa">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="card-surface h-fit p-[clamp(24px,2.4vw,40px)] lg:sticky lg:top-[calc(var(--header-h)+24px)]" data-reveal="up" data-delay="0.1">
            <div className="flex items-center gap-3 text-bronze">
              <Sparkle size={22} />
              <h2 className="font-serif text-[26px] text-ink">Qué incluye</h2>
            </div>
            <ul className="mt-6 space-y-4">
              {s.includes.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] text-cocoa">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blush text-bronze-700">
                    <Check size={12} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line-soft pt-6">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-taupe">Duración</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{formatDuration(s.duration)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-taupe">Desde</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{formatPrice(s.price)}</dd>
              </div>
            </dl>
            <div className="mt-8 grid gap-3">
              <Link href={`/reservar?servicio=${s.slug}`} className="btn btn-primary w-full">
                Reservar ahora <ArrowRight size={15} className="btn-arrow" />
              </Link>
              <a href={whatsappLink(`¡Hola! Quisiera consultar por ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
                <WhatsApp size={17} /> Consultar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      {s.gallery.length > 0 && (
        <section className="bg-cream pb-[clamp(56px,6vw,110px)]" aria-label="Galería del servicio">
          <div className="container-x grid gap-4 sm:grid-cols-3" data-reveal="stagger">
            {s.gallery.map((g, i) => (
              <div key={i} className={`relative overflow-hidden rounded-[18px] ${i === 1 ? 'aspect-[3/4] sm:translate-y-10' : 'aspect-[3/4]'}`}>
                <Media slot={g} sizes="(min-width: 640px) 30vw, 92vw" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-ivory py-[clamp(56px,6vw,110px)]">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className="h-section mt-3 text-ink">Todo lo que querés saber</h2>
            <Link href="/preguntas-frecuentes" className="mt-6 inline-flex items-center gap-2 text-sm text-ink">
              <span className="link-underline">Ver todas las preguntas</span> <ArrowRight size={14} />
            </Link>
          </div>
          <FaqList items={relatedFaqs} />
        </div>
      </section>

      <section className="bg-cream py-[clamp(56px,6vw,110px)]" aria-labelledby="related-title">
        <div className="container-x">
          <h2 id="related-title" className="h-section text-ink" data-reveal="lines">
            <Lines
              lines={[
                <>
                  También te puede <em className="font-[300] italic">interesar</em>
                </>,
              ]}
            />
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
            {related.map((r) => (
              <li key={r.slug}>
                <ServiceCard service={r} sizes="(min-width: 1024px) 30vw, 46vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
