import Link from 'next/link'
import { Media } from '@/components/ui/Media'
import { ArrowRight, Diamond, Heart, Lotus } from '@/components/ui/Icons'
import { media } from '@/content/media'

const features = [
  { icon: Diamond, title: ['Profesionalismo', 'y experiencia'] },
  { icon: Heart, title: ['Atención', 'personalizada'] },
  { icon: Lotus, title: ['Resultados', 'que inspiran'] },
]

export function AboutSection() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-ivory">
      {/* Imagen a sangre a la izquierda */}
      <div className="relative aspect-[4/3] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[52%]" data-reveal="fade">
        <div className="absolute inset-[-8%_0]" data-parallax="0.12">
          <Media slot={media.about} sizes="(min-width: 1024px) 52vw, 100vw" />
        </div>
        <div
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(250_245_239/0)_55%,rgb(250_245_239/0.7)_80%,#faf5ef_100%)] lg:block"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,#faf5ef,transparent)] lg:hidden" aria-hidden />
      </div>

      <div className="container-x relative grid gap-10 py-12 lg:min-h-[max(360px,25.2vw)] lg:grid-cols-[51.3%_minmax(0,1fr)_1px_max-content] lg:items-center lg:gap-x-[clamp(20px,2.6vw,40px)] lg:py-[clamp(36px,3.9vw,60px)]">
        <div className="hidden lg:block" aria-hidden />
        <div>
          <p className="eyebrow" data-reveal="fade">
            Sobre Andrea García
          </p>
          <h2 id="about-title" className="h-section mt-[clamp(10px,1vw,16px)] text-ink" data-reveal="lines">
            <span className="line-mask">
              <span>Experiencia, pasión</span>
            </span>
            <span className="line-mask">
              <span>y dedicación</span>
            </span>
          </h2>
          <p className="mt-[clamp(12px,1.2vw,18px)] max-w-[34rem] text-[clamp(13px,0.95vw,15.5px)] leading-[1.7] text-cocoa" data-reveal="up">
            Somos un estudio de belleza especializado en maquillaje y peinados para eventos. Combinamos técnicas de vanguardia con un trato cercano y
            personalizado, para que te sientas única y radiante en todo momento.
          </p>
          <div className="mt-[clamp(18px,1.8vw,28px)]" data-reveal="up">
            <Link href="/sobre-nosotros" className="btn btn-primary btn-sm">
              Conocé más sobre nosotros <ArrowRight size={15} className="btn-arrow" />
            </Link>
          </div>
        </div>

        <span className="hidden h-[78%] w-px self-center bg-line lg:block" aria-hidden />

        <ul className="grid gap-[clamp(22px,2.6vw,40px)] sm:grid-cols-3 lg:grid-cols-1" data-reveal="stagger">
          {features.map(({ icon: Icon, title }) => (
            <li key={title[0]} className="flex items-center gap-[clamp(14px,1.4vw,22px)]">
              <Icon size={30} className="shrink-0 text-bronze" />
              <p className="text-[clamp(13px,1.02vw,16px)] leading-[1.35] text-cocoa">
                {title[0]}
                <br />
                {title[1]}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
