import type { Metadata } from 'next'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { Stars } from '@/components/ui/Stars'
import { ReviewForm } from '@/components/forms/ReviewForm'
import { getPublicTestimonials } from '@/lib/data/reviews'
import { media } from '@/content/media'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Opiniones',
  description: 'Lo que dicen nuestras clientas sobre Andrea García Maquillaje y Peinados. Leé sus experiencias y dejá la tuya.',
}

export default async function OpinionesPage() {
  const items = await getPublicTestimonials()
  const avg = items.reduce((a, t) => a + t.rating, 0) / Math.max(items.length, 1)

  return (
    <>
      <PageHero
        eyebrow="Opiniones"
        title={
          <Lines
            lines={[
              'Lo que dicen',
              <em key="e" className="font-[300] italic">
                nuestras clientas
              </em>,
            ]}
          />
        }
        description="La mejor forma de conocernos es a través de quienes ya vivieron la experiencia Andrea García."
        image={media.pageHero.opiniones}
        crumbs={[{ label: 'Opiniones' }]}
      >
        <div className="flex items-center gap-4">
          <span className="font-serif text-6xl font-[300] text-ink">{avg.toFixed(1)}</span>
          <div>
            <Stars size={18} value={Math.round(avg)} />
            <p className="mt-1 text-sm text-cocoa">{site.stats.happyClients} clientas felices</p>
          </div>
        </div>
      </PageHero>

      <section className="bg-cream py-[clamp(48px,5vw,96px)]" aria-label="Testimonios">
        <div className="container-x">
          <ul className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>li]:mb-5" data-reveal="stagger">
            {items.map((t, i) => (
              <li key={i} className="break-inside-avoid">
                <figure className="card-surface p-[clamp(24px,2.2vw,36px)]">
                  <Stars value={t.rating} size={15} />
                  <blockquote className="mt-5 font-serif text-[clamp(19px,1.4vw,22px)] font-[330] leading-[1.45] text-ink">“{t.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line-soft pt-5">
                    <span className="grid size-10 place-items-center rounded-full bg-blush font-serif text-lg text-bronze-700">{t.name.charAt(0)}</span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{t.name}</span>
                      {t.service && <span className="block text-xs text-taupe">{t.service}</span>}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-[clamp(56px,6vw,110px)]" aria-labelledby="leave-review">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Tu opinión
            </p>
            <h2 id="leave-review" className="h-section mt-3 text-ink" data-reveal="lines">
              <Lines
                lines={[
                  'Contanos tu',
                  <em key="e" className="font-[300] italic">
                    experiencia
                  </em>,
                ]}
              />
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-cocoa" data-reveal="up">
              Tu opinión nos ayuda a crecer y ayuda a otras clientas a elegirnos. Todas las opiniones se revisan antes de publicarse.
            </p>
          </div>
          <div>
            <ReviewForm />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
