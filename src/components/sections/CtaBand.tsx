import Link from 'next/link'
import { ArrowRight, WhatsApp } from '@/components/ui/Icons'
import { Media } from '@/components/ui/Media'
import { Magnetic } from '@/components/motion/Magnetic'
import { media } from '@/content/media'
import { whatsappLink } from '@/content/site'

export function CtaBand({
  title = 'Tu próxima versión, empieza acá',
  text = 'Elegí el servicio, la fecha y reservá en minutos.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="bg-cream py-[clamp(48px,5vw,min(max(88px,6.111vw),176px))]">
      <div className="container-x">
        <div
          className="relative isolate overflow-hidden rounded-[clamp(16px,1.4vw,min(max(24px,1.667vw),48px))] bg-[linear-gradient(115deg,#ede7d4_0%,#e8e0c8_55%,#ddd2b6_100%)] px-[clamp(24px,4vw,min(max(72px,5vw),144px))] py-[clamp(40px,4.6vw,min(max(80px,5.556vw),160px))]"
          data-reveal="up"
        >
          <div className="absolute inset-y-0 right-0 -z-10 w-[44%] max-md:w-[70%] max-md:opacity-35">
            <div className="absolute inset-[-8%_0]" data-parallax="0.1">
              <Media slot={media.bookingCta} sizes="(min-width: 768px) 56vw, 190vw" quality={90} />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#e8e0c8_0%,rgb(232_224_200/0.35)_40%,rgb(232_224_200/0)_70%)]" aria-hidden />
          </div>
          <p className="eyebrow">Reservá tu cita</p>
          <h2 className="h-section mt-3 max-w-[16ch] text-ink">{title}</h2>
          <p className="mt-4 max-w-[42ch] text-[clamp(14px,1vw,min(max(16px,1.111vw),32px))] text-cocoa">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/reservar" className="btn btn-primary">
                Reservar ahora <ArrowRight size={15} className="btn-arrow" />
              </Link>
            </Magnetic>
            <a href={whatsappLink('¡Hola Andrea! Quisiera consultar por un turno.')} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsApp size={17} /> Escribime
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
