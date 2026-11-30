import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { CalendarSolid, Facebook, Instagram, WhatsApp, TikTok } from '@/components/ui/Icons'
import { legalNav, mainNav, site, whatsappLink } from '@/content/site'

export function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { label: 'Instagram', href: site.social.instagram, icon: Instagram, external: true },
    { label: 'Facebook', href: site.social.facebook, icon: Facebook, external: true },
    { label: 'WhatsApp', href: whatsappLink('¡Hola Andrea! Quisiera hacer una consulta.'), icon: WhatsApp, external: true },
    ...(site.social.tiktok ? [{ label: 'TikTok', href: site.social.tiktok, icon: TikTok, external: true }] : []),
    { label: 'Reservar online', href: '/reservar', icon: CalendarSolid, external: false },
  ]

  return (
    <footer className="relative mt-[clamp(28px,2.2vw,40px)] bg-cream" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Pie de página
      </h2>
      <div className="container-x">
        <div className="flex flex-col items-center gap-8 py-8 xl:flex-row xl:gap-6 xl:py-[clamp(18px,1.6vw,26px)]">
          <Logo className="shrink-0" />
          <span className="hidden h-px flex-1 bg-line xl:block" aria-hidden />
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap items-center justify-center gap-y-3 text-[clamp(12px,0.88vw,14px)] text-cocoa">
              {mainNav.map((item, i) => (
                <li key={item.href} className="flex items-center whitespace-nowrap">
                  {i > 0 && <span className="mx-[clamp(8px,1.1vw,18px)] h-3.5 w-px bg-line" aria-hidden />}
                  <Link href={item.href} className="link-underline transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <span className="hidden h-px flex-1 bg-line xl:block" aria-hidden />
          <ul className="flex items-center gap-[clamp(18px,1.9vw,30px)] text-ink">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                {external ? (
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-[color,transform] duration-500 hover:-translate-y-0.5 hover:text-bronze"
                  >
                    <Icon size={21} />
                  </a>
                ) : (
                  <Link href={href} aria-label={label} className="block transition-[color,transform] duration-500 hover:-translate-y-0.5 hover:text-bronze">
                    <Icon size={21} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line-soft">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[12px] text-taupe sm:flex-row">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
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
        </div>
      </div>
    </footer>
  )
}
