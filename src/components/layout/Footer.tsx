import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { BackToTop } from './BackToTop'
import { ArrowRight, Calendar, Facebook, Instagram, TikTok, WhatsApp } from '@/components/ui/Icons'
import { legalNav, mainNav, site, whatsappLink } from '@/content/site'

const MARQUEE = ['Novias', 'Eventos', 'Maquillaje', 'Peinados', 'Quinceañeras', 'Sesiones de fotos']

export function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { label: 'Instagram', href: site.social.instagram, icon: Instagram, external: true },
    { label: 'Facebook', href: site.social.facebook, icon: Facebook, external: true },
    { label: 'WhatsApp', href: whatsappLink('¡Hola Andrea! Quisiera hacer una consulta.'), icon: WhatsApp, external: true },
    ...(site.social.tiktok ? [{ label: 'TikTok', href: site.social.tiktok, icon: TikTok, external: true }] : []),
    { label: 'Reservar online', href: '/reservar', icon: Calendar, external: false },
  ]

  return (
    <footer className="relative mt-[clamp(48px,5vw,min(max(96px,6.667vw),192px))] overflow-hidden bg-ivory" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Pie de página
      </h2>

      {/* Cinta de servicios */}
      <div className="border-y border-line-soft py-[clamp(18px,2vw,min(max(30px,2.083vw),60px))]" aria-hidden>
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {MARQUEE.map((w) => (
                <li
                  key={w}
                  className="flex items-center whitespace-nowrap font-serif text-[clamp(34px,4.6vw,min(max(76px,5.278vw),152px))] font-[300] leading-none tracking-[-0.02em] text-ink/85"
                >
                  <span className="px-[clamp(18px,2.2vw,min(max(40px,2.778vw),80px))]">{w}</span>
                  <span className="size-[clamp(6px,0.55vw,min(max(9px,0.625vw),18px))] rotate-45 bg-bronze-300" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-x-10 gap-y-12 sm:grid-cols-2 py-[clamp(48px,5.5vw,min(max(96px,6.667vw),192px))] lg:grid-cols-[1.25fr_1fr_1fr_1.1fr] lg:gap-[clamp(28px,3vw,min(max(56px,3.889vw),112px))]">
        <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1">
          <Logo size="footer" layout="stacked" />
          <p className="mt-6 max-w-[30ch] text-[0.9375rem] leading-relaxed text-cocoa">Maquillaje y peinados para los momentos más importantes de tu vida.</p>
        </div>

        <nav aria-label="Pie de página">
          <p className="eyebrow text-taupe">Navegación</p>
          <ul className="mt-6 space-y-3">
            {[{ label: 'Inicio', href: '/' }, ...mainNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline font-serif text-[clamp(19px,1.45vw,min(max(22px,1.528vw),44px))] font-[360] text-ink transition-colors hover:text-bronze-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-taupe">Contacto</p>
          <ul className="mt-6 space-y-4 text-[0.9375rem] text-cocoa">
            <li>
              <a href={whatsappLink('¡Hola Andrea!')} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="link-underline break-all hover:text-ink">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
                {site.contact.address}
                <br />
                {site.contact.city}
              </a>
            </li>
          </ul>
          <p className="eyebrow mt-10 text-taupe">Horarios</p>
          <dl className="mt-4 space-y-2 text-[0.875rem]">
            {site.hoursDisplay.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt className="text-cocoa">{h.days}</dt>
                <dd className="text-right text-ink">{h.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="eyebrow text-taupe">Reservá tu cita</p>
          <p className="mt-6 font-serif text-[clamp(26px,2.2vw,min(max(34px,2.361vw),68px))] font-[320] leading-[1.1] tracking-[-0.02em] text-ink">
            Agendá tu próximo look en minutos
          </p>
          <Link href="/reservar" className="btn btn-primary mt-7">
            Reservar ahora <ArrowRight size={15} className="btn-arrow" />
          </Link>
          <ul className="mt-10 flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon, external }) => {
              const cls =
                'grid size-11 place-items-center rounded-full border border-line text-ink transition-[background-color,color,border-color] duration-500 hover:border-bronze hover:bg-bronze hover:text-white'
              return (
                <li key={label}>
                  {external ? (
                    <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={cls}>
                      <Icon size={18} />
                    </a>
                  ) : (
                    <Link href={href} aria-label={label} className={cls}>
                      <Icon size={18} />
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-soft">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-[0.7812rem] text-taupe sm:flex-row">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <ul className="flex items-center">
              {legalNav.map((item, i) => (
                <li key={item.href} className="flex items-center">
                  {i > 0 && <span className="mx-3 h-3 w-px bg-line" aria-hidden />}
                  <Link href={item.href} className="link-underline transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  )
}
