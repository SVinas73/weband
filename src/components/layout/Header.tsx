'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { BrandMark, Logo } from '@/components/ui/Logo'
import { ArrowRight, ChevronDown, Close, Menu, Instagram, Facebook, WhatsApp } from '@/components/ui/Icons'
import { Media } from '@/components/ui/Media'
import { mainNav, site, whatsappLink } from '@/content/site'
import { featuredServices } from '@/content/services'
import { cn } from '@/lib/cn'
import { gsap, useGSAP, prefersReducedMotion } from '@/components/motion/gsap'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const lastY = useRef(0)
  const closeTimer = useRef<number | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const dropdownId = useId()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 480 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 480) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar menús al navegar (ajuste de estado durante el render, patrón recomendado por React)
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setMenuOpen(false)
    setServicesOpen(false)
  }

  // Bloquear scroll con menú móvil abierto
  useEffect(() => {
    if (menuOpen) window.__lenis?.stop()
    else window.__lenis?.start()
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const openServices = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }, [])
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160)
  }, [])

  useGSAP(
    () => {
      if (!menuOpen || !menuRef.current || prefersReducedMotion()) return
      gsap.fromTo(
        menuRef.current.querySelectorAll('[data-menu-item]'),
        { yPercent: 110, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.06, ease: 'expo.out', delay: 0.15 },
      )
    },
    { dependencies: [menuOpen] },
  )

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const onHome = pathname === '/'

  return (
    <>
      <a
        href="#contenido"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-ink px-5 py-2.5 text-sm text-cream transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,backdrop-filter] duration-700 ease-[var(--ease-luxe)]',
          hidden && !menuOpen && !servicesOpen ? '-translate-y-full' : 'translate-y-0',
          scrolled || !onHome ? 'bg-cream/80 shadow-[0_1px_0_rgb(227_212_199/0.7)] backdrop-blur-xl backdrop-saturate-150' : 'header-clear bg-transparent',
        )}
      >
        <div className="container-x grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center gap-6 xl:grid-cols-[auto_1fr_auto]">
          <Logo className="-ml-1 justify-self-start" />

          <nav
            aria-label="Principal"
            className="nav-capsule hidden justify-self-center rounded-full px-[clamp(18px,1.8vw,min(max(30px,2.083vw),60px))] py-2.5 transition-[background-color,box-shadow,backdrop-filter] duration-700 xl:block"
          >
            <ul className="flex items-center gap-[clamp(14px,1.9vw,min(max(34px,2.361vw),68px))]">
              {mainNav.map((item) =>
                'hasMenu' in item && item.hasMenu ? (
                  <li key={item.href} className="relative" onMouseEnter={openServices} onMouseLeave={scheduleClose}>
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        className="nav-link link-underline whitespace-nowrap py-1 text-[clamp(12.5px,0.96vw,min(max(15px,1.042vw),30px))] text-cocoa transition-colors hover:text-ink"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="grid size-6 place-items-center rounded-full text-cocoa transition hover:text-ink"
                        aria-expanded={servicesOpen}
                        aria-controls={dropdownId}
                        aria-label="Abrir submenú de servicios"
                        onClick={() => setServicesOpen((v) => !v)}
                        onKeyDown={(e) => e.key === 'Escape' && setServicesOpen(false)}
                      >
                        <ChevronDown className={cn('transition-transform duration-500', servicesOpen && 'rotate-180')} />
                      </button>
                    </div>

                    <div
                      id={dropdownId}
                      className={cn(
                        'absolute left-1/2 top-full z-10 w-[min(min(max(760px,52.778vw),1520px),80vw)] -translate-x-1/2 pt-5 transition-all duration-500 ease-[var(--ease-luxe)]',
                        servicesOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
                      )}
                      onKeyDown={(e) => e.key === 'Escape' && setServicesOpen(false)}
                    >
                      <div className="overflow-hidden rounded-[22px] border border-line-soft bg-cream-50/95 p-3 shadow-lift backdrop-blur-xl">
                        <ul className="grid grid-cols-4 gap-3">
                          {featuredServices.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/servicios/${s.slug}`}
                                className="group/item block rounded-2xl p-1.5 transition hover:bg-white"
                                tabIndex={servicesOpen ? 0 : -1}
                              >
                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                                  <Media
                                    slot={s.image}
                                    sizes="(min-width: 1440px) 16vw, 230px"
                                    imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover/item:scale-[1.06]"
                                  />
                                </div>
                                <p className="mt-3 px-1 font-serif text-[1.0625rem] leading-tight text-ink">{s.name}</p>
                                <p className="mt-1 px-1 pb-1 text-[0.75rem] leading-snug text-taupe">{s.tagline}</p>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 flex items-center justify-between rounded-2xl bg-blush/60 px-5 py-3.5">
                          <p className="text-[0.8125rem] text-cocoa">¿Buscás algo más? Tenemos opciones para cada ocasión.</p>
                          <Link
                            href="/servicios"
                            className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink"
                            tabIndex={servicesOpen ? 0 : -1}
                          >
                            Ver todos los servicios <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className="nav-link link-underline whitespace-nowrap py-1 text-[clamp(12.5px,0.96vw,min(max(15px,1.042vw),30px))] text-cocoa transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <Link href="/reservar" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Reservar cita <ArrowRight size={15} className="btn-arrow" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line bg-cream-50/70 text-ink backdrop-blur xl:hidden"
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className={cn(
          'fixed inset-0 z-[60] flex flex-col bg-cream transition-[clip-path,visibility] duration-[900ms] ease-[var(--ease-silk)] xl:hidden',
          menuOpen ? 'visible [clip-path:inset(0_0_0_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]',
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <Logo size="menu" />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-ink"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          >
            <Close />
          </button>
        </div>
        <nav aria-label="Menú móvil" className="container-x flex-1 overflow-y-auto pb-8 pt-6">
          <ul className="space-y-1">
            {[{ label: 'Inicio', href: '/' }, ...mainNav].map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  data-menu-item
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="flex items-baseline gap-4 py-2 font-serif text-[clamp(34px,9vw,min(max(48px,3.333vw),259px))] font-light leading-[1.05] tracking-[-0.02em] text-ink aria-[current=page]:text-bronze-700"
                >
                  <span className="font-sans text-[0.6875rem] tracking-[0.2em] text-mist">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 overflow-hidden">
            <div data-menu-item className="space-y-6">
              <Link href="/reservar" className="btn btn-primary w-full">
                Reservar mi cita <ArrowRight size={15} className="btn-arrow" />
              </Link>
              <div className="flex items-center justify-between text-sm text-cocoa">
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                <div className="flex items-center gap-4 text-ink">
                  <a href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                    <Instagram />
                  </a>
                  <a href={site.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                    <Facebook />
                  </a>
                  <a href={whatsappLink()} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                    <WhatsApp />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t border-line-soft pt-6">
                <BrandMark px={96} className="size-[72px]" />
                <p className="text-[0.8125rem] leading-relaxed text-taupe">
                  {site.contact.address}, {site.contact.city}
                  <br />
                  {site.hoursDisplay[0].days} · {site.hoursDisplay[0].hours}
                </p>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
