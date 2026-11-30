import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { Media } from '@/components/ui/Media'
import { ArrowRight, Diamond, Heart, Lotus, Sparkle } from '@/components/ui/Icons'
import { Counter } from '@/components/sections/Counter'
import { media } from '@/content/media'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Sobre nosotros',
  description: 'Somos un estudio de belleza especializado en maquillaje y peinados para eventos. Conocé nuestra historia, valores y equipo.',
}

const values = [
  {
    icon: Diamond,
    title: 'Profesionalismo y experiencia',
    text: 'Formación constante en técnicas internacionales y productos de alta gama, hipoalergénicos y de larga duración.',
  },
  { icon: Heart, title: 'Atención personalizada', text: 'Escuchamos, asesoramos y diseñamos cada look para vos. Nada de fórmulas: tu belleza es única.' },
  { icon: Lotus, title: 'Resultados que inspiran', text: 'Looks que se ven increíbles en persona y en cámara, y que te acompañan impecables toda la noche.' },
  { icon: Sparkle, title: 'Un espacio para vos', text: 'Un estudio cálido y luminoso, pensado para que vivas la previa de tu evento con calma y disfrute.' },
]

const team = [
  { name: 'Nombre Apellido', role: 'Fundadora · Maquilladora principal' },
  { name: 'Nombre Apellido', role: 'Estilista de peinados' },
  { name: 'Nombre Apellido', role: 'Maquilladora social y novias' },
]

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre Andrea García"
        title={
          <Lines
            lines={[
              'Experiencia, pasión',
              <em key="e" className="font-[300] italic">
                y dedicación
              </em>,
            ]}
          />
        }
        description="Somos un estudio de belleza especializado en maquillaje y peinados para eventos. Combinamos técnicas de vanguardia con un trato cercano y personalizado."
        image={media.pageHero.sobre}
        crumbs={[{ label: 'Sobre nosotros' }]}
      />

      <section className="bg-cream py-[clamp(56px,6vw,120px)]" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-[clamp(32px,6vw,110px)] lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]" data-reveal="clip">
              <Media slot={media.about} sizes="(min-width: 1024px) 45vw, 92vw" />
            </div>
            <div
              className="absolute -bottom-8 -right-4 hidden aspect-square w-[42%] overflow-hidden rounded-[20px] border-[6px] border-cream shadow-lift sm:block"
              data-reveal="scale"
              data-delay="0.3"
            >
              <Media slot={media.aboutSecondary} sizes="20vw" />
            </div>
          </div>
          <div>
            <p className="eyebrow" data-reveal="fade">
              Nuestra historia
            </p>
            <h2 id="story-title" className="h-section mt-3 text-ink" data-reveal="lines">
              <Lines
                lines={[
                  'Nacimos para',
                  <em key="e" className="font-[300] italic">
                    realzar lo que ya sos
                  </em>,
                ]}
              />
            </h2>
            <div className="mt-6 space-y-5 text-[clamp(15.5px,1.1vw,17.5px)] leading-[1.8] text-cocoa" data-reveal="up">
              <p>
                {site.name} nació de una convicción simple: el maquillaje y el peinado no deberían transformarte en otra persona, sino ayudarte a verte y
                sentirte como tu mejor versión en los días que más importan.
              </p>
              <p>
                Desde hace más de {site.stats.yearsExperience} años acompañamos a novias, quinceañeras, madrinas e invitadas. Cada servicio empieza con una
                conversación: queremos conocer tu historia, tu estilo y el momento que vas a vivir.
              </p>
              <p>Hoy somos un equipo de profesionales apasionadas por el detalle, la técnica y, sobre todo, por las personas.</p>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8" data-reveal="up">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Años</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,48px)] font-[300] text-ink">
                  +<Counter to={site.stats.yearsExperience} />
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Clientas</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,48px)] font-[300] text-ink">
                  +<Counter to={1000} />
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Eventos</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,48px)] font-[300] text-ink">
                  +<Counter to={1500} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-[clamp(56px,6vw,120px)]" aria-labelledby="values-title">
        <div className="container-x">
          <p className="eyebrow" data-reveal="fade">
            Lo que nos define
          </p>
          <h2 id="values-title" className="h-section mt-3 max-w-xl text-ink" data-reveal="lines">
            <Lines
              lines={[
                'Nuestros',
                <em key="e" className="font-[300] italic">
                  valores
                </em>,
              ]}
            />
          </h2>
          <ul
            className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-line-soft bg-line-soft sm:grid-cols-2 lg:grid-cols-4"
            data-reveal="stagger"
          >
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-ivory p-[clamp(24px,2.4vw,40px)] transition-colors duration-500 hover:bg-cream-50">
                <Icon size={34} className="text-bronze" />
                <h3 className="mt-6 font-serif text-[23px] leading-tight text-ink">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cocoa">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-[clamp(56px,6vw,120px)]" aria-labelledby="team-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow" data-reveal="fade">
                Equipo
              </p>
              <h2 id="team-title" className="h-section mt-3 text-ink" data-reveal="lines">
                <Lines
                  lines={[
                    'Las manos detrás',
                    <em key="e" className="font-[300] italic">
                      de cada look
                    </em>,
                  ]}
                />
              </h2>
            </div>
            <Link href="/reservar" className="btn btn-outline btn-sm" data-reveal="fade">
              Reservá con nosotras <ArrowRight size={14} className="btn-arrow" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
            {team.map((m, i) => (
              <li key={i}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                  <Media slot={media.team[i]} sizes="(min-width: 1024px) 30vw, 46vw" />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">{m.name}</h3>
                <p className="mt-1 text-sm text-taupe">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
