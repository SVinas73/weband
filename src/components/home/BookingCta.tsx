import Link from 'next/link'
import { Media } from '@/components/ui/Media'
import { ArrowRight } from '@/components/ui/Icons'
import { Magnetic } from '@/components/motion/Magnetic'
import { media } from '@/content/media'

export function BookingCta() {
  return (
    <article
      aria-labelledby="booking-cta-title"
      className="relative isolate flex min-h-[max(260px,16.8vw)] items-center overflow-hidden rounded-[clamp(12px,0.9vw,min(max(14px,0.972vw),28px))] bg-[linear-gradient(115deg,#ede7d4_0%,#e8e0c8_55%,#ddd2b6_100%)]"
      data-reveal="up"
      data-delay="0.1"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-[46%] max-sm:w-[60%] max-sm:opacity-40">
        <div className="absolute inset-[-6%_0]" data-parallax="0.1">
          <Media slot={media.bookingCta} sizes="(min-width: 1024px) 40vw, 140vw" quality={90} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#e8e0c8_0%,rgb(232_224_200/0.4)_35%,rgb(232_224_200/0)_65%)]" aria-hidden />
      </div>
      <div className="w-full px-[clamp(20px,2.7vw,min(max(40px,2.778vw),80px))] py-[clamp(22px,2vw,min(max(30px,2.083vw),60px))]">
        <p className="eyebrow">Reservá tu cita</p>
        <h2
          id="booking-cta-title"
          className="mt-[clamp(8px,0.8vw,min(max(12px,0.833vw),24px))] font-serif text-[clamp(28px,2.4vw,min(max(38px,2.639vw),76px))] font-[330] leading-[1.06] tracking-[-0.02em] text-ink"
        >
          Tu próxima versión,
          <br />
          empieza acá
        </h2>
        <p className="mt-[clamp(10px,1.1vw,min(max(16px,1.111vw),32px))] text-[clamp(13px,0.86vw,min(max(14px,0.972vw),28px))] text-cocoa">
          Elegí el servicio, la fecha y reservá en minutos.
        </p>
        <div className="mt-[clamp(14px,1.5vw,min(max(22px,1.528vw),44px))]">
          <Magnetic>
            <Link href="/reservar" className="btn btn-primary min-w-[clamp(170px,16.1vw,min(max(240px,16.667vw),480px))]">
              Reservar ahora <ArrowRight size={15} className="btn-arrow" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </article>
  )
}
