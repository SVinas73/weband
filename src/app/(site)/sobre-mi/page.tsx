import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { Media } from '@/components/ui/Media'
import { BrandMark } from '@/components/ui/Logo'
import { ArrowRight, Calendar, Diamond, Heart, Lotus, MapPin, Sparkle, User } from '@/components/ui/Icons'
import { Counter } from '@/components/sections/Counter'
import { media } from '@/content/media'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Soy Andrea García, maquilladora y estilista especializada en maquillaje y peinados para eventos. Un servicio personal y exclusivo, de principio a fin.',
}

const values = [
  {
    icon: Diamond,
    title: 'Profesionalismo y experiencia',
    text: 'Me formo constantemente en técnicas internacionales y trabajo con productos de alta gama, hipoalergénicos y de larga duración.',
  },
  { icon: Heart, title: 'Atención personalizada', text: 'Te escucho, te asesoro y diseño cada look para vos. Nada de fórmulas: tu belleza es única.' },
  {
    icon: Lotus,
    title: 'Resultados que inspiran',
    text: 'Looks que se ven increíbles en persona y en cámara, y que te acompañan impecables toda la noche.',
  },
  { icon: Sparkle, title: 'Un espacio para vos', text: 'Un estudio cálido y luminoso, pensado para que vivas la previa de tu evento con calma y disfrute.' },
]

const exclusive = [
  {
    icon: User,
    title: 'Atención uno a uno',
    text: 'Me encargo yo misma de tu maquillaje y de tu peinado, de principio a fin. Sin cambios de manos ni apuros.',
  },
  {
    icon: Calendar,
    title: 'Agenda reducida',
    text: 'Tomo pocas citas por día para dedicarle a cada clienta el tiempo que merece. Por eso te recomiendo reservar con anticipación.',
  },
  {
    icon: MapPin,
    title: 'Voy a donde estés',
    text: 'Te recibo en el estudio o me traslado a tu casa, hotel o salón el día de tu evento.',
  },
]

export default function SobreMiPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre mí"
        title={<Lines lines={['Hola, soy', <span key="e">Andrea García</span>]} />}
        description="Maquilladora y estilista especializada en maquillaje y peinados para eventos. Trabajo de forma personal: cada clienta es atendida por mí, de principio a fin."
        image={media.pageHero.sobre}
        crumbs={[{ label: 'Sobre mí' }]}
      >
        <Link href="/reservar" className="btn btn-primary">
          Reservá tu cita <ArrowRight size={15} className="btn-arrow" />
        </Link>
      </PageHero>

      <section className="bg-cream py-[clamp(56px,6vw,min(max(120px,8.333vw),240px))]" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-[clamp(32px,6vw,min(max(110px,7.639vw),220px))] lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]" data-reveal="clip">
              <Media slot={media.about} sizes="1040px" quality={90} />
            </div>
            <div
              className="absolute -bottom-8 -right-4 hidden aspect-square w-[42%] overflow-hidden rounded-[20px] border-[6px] border-cream shadow-lift sm:block"
              data-reveal="scale"
              data-delay="0.3"
            >
              <Media slot={media.aboutSecondary} sizes="(min-width: 1024px) 20vw, 42vw" quality={90} />
            </div>
          </div>
          <div>
            <p className="eyebrow" data-reveal="fade">
              Mi historia
            </p>
            <h2 id="story-title" className="h-section mt-3 text-ink" data-reveal="lines">
              <Lines lines={['Realzar lo que', <span key="e">ya sos</span>]} />
            </h2>
            <div className="mt-6 space-y-5 text-[clamp(15.5px,1.1vw,min(max(17.5px,1.215vw),35px))] leading-[1.8] text-cocoa" data-reveal="up">
              <p>
                Creo que el maquillaje y el peinado no deberían transformarte en otra persona, sino ayudarte a verte y sentirte como tu mejor versión en los
                días que más importan.
              </p>
              <p>
                Desde hace más de {site.stats.yearsExperience} años acompaño a novias, quinceañeras, madrinas e invitadas. Cada servicio empieza con una
                conversación: quiero conocer tu historia, tu estilo y el momento que vas a vivir.
              </p>
              <p>
                Trabajo sola, y lo elijo así: me permite dedicarte toda mi atención, cuidar cada detalle y acompañarte con calma desde la prueba hasta el último
                retoque.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4" data-reveal="up">
              <BrandMark px={96} className="size-16" />
              <div>
                <p className="font-serif text-2xl text-ink">{site.name}</p>
                <p className="text-sm uppercase tracking-[0.12em] text-bronze-700">Maquillaje y Peinados</p>
              </div>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8" data-reveal="up">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Años</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,min(max(48px,3.333vw),96px))] font-[300] text-ink">
                  +<Counter to={site.stats.yearsExperience} />
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Clientas</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,min(max(48px,3.333vw),96px))] font-[300] text-ink">
                  +<Counter to={1000} />
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Eventos</dt>
                <dd className="mt-2 font-serif text-[clamp(34px,3vw,min(max(48px,3.333vw),96px))] font-[300] text-ink">
                  +<Counter to={1500} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-[clamp(56px,6vw,min(max(120px,8.333vw),240px))]" aria-labelledby="values-title">
        <div className="container-x">
          <p className="eyebrow" data-reveal="fade">
            Lo que me define
          </p>
          <h2 id="values-title" className="h-section mt-3 max-w-xl text-ink" data-reveal="lines">
            <Lines lines={['Mis valores']} />
          </h2>
          <ul
            className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-line-soft bg-line-soft sm:grid-cols-2 lg:grid-cols-4"
            data-reveal="stagger"
          >
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-ivory p-[clamp(24px,2.4vw,min(max(40px,2.778vw),80px))] transition-colors duration-500 hover:bg-cream-50">
                <Icon size={34} className="text-bronze" />
                <h3 className="mt-6 font-serif text-[1.4375rem] leading-tight text-ink">{title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-cocoa">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-[clamp(56px,6vw,min(max(120px,8.333vw),240px))]" aria-labelledby="exclusive-title">
        <div className="container-x grid gap-[clamp(32px,5vw,min(max(96px,6.667vw),192px))] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Un servicio exclusivo
            </p>
            <h2 id="exclusive-title" className="h-section mt-3 text-ink" data-reveal="lines">
              <Lines lines={['Un solo par de manos,', <span key="e">de principio a fin</span>]} />
            </h2>
            <p className="mt-6 max-w-[46ch] text-[clamp(15.5px,1.1vw,min(max(17.5px,1.215vw),35px))] leading-[1.8] text-cocoa" data-reveal="up">
              No vas a pasar de una persona a otra: desde la primera consulta hasta el último retoque, soy yo quien te acompaña. Eso es lo que hace que cada
              look sea coherente, cuidado y realmente tuyo.
            </p>
            <div className="mt-8" data-reveal="up">
              <Link href="/reservar" className="btn btn-primary">
                Reservá con Andrea <ArrowRight size={15} className="btn-arrow" />
              </Link>
            </div>
          </div>
          <ul className="grid gap-4" data-reveal="stagger">
            {exclusive.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card-surface flex gap-5 p-[clamp(20px,2vw,min(max(32px,2.222vw),64px))]">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-blush text-bronze-700">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-serif text-[1.4375rem] leading-tight text-ink">{title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-cocoa">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
