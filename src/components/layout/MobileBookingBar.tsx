'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, WhatsApp } from '@/components/ui/Icons'
import { whatsappLink } from '@/content/site'
import { cn } from '@/lib/cn'

/** Acceso rápido a reservar en celulares: aparece al bajar y se oculta en el footer. */
export function MobileBookingBar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const hiddenRoute = pathname.startsWith('/reservar') || pathname.startsWith('/reserva/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const footer = document.querySelector('footer')
    const io = footer ? new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting), { threshold: 0 }) : null
    if (footer && io) io.observe(footer)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [pathname])

  const show = scrolled && !footerVisible && !hiddenRoute
  return (
    <div
      className={cn(
        'fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-700 ease-[var(--ease-luxe)] lg:hidden',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[130%] opacity-0',
      )}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-2 rounded-full border border-white/60 bg-cream/85 p-1.5 shadow-[0_18px_40px_-18px_rgb(74_58_48/0.55)] backdrop-blur-xl">
        <Link href="/reservar" className="btn btn-primary btn-sm flex-1" tabIndex={show ? 0 : -1}>
          Reservar cita <ArrowRight size={15} className="btn-arrow" />
        </Link>
        <a
          href={whatsappLink('¡Hola Andrea! Quisiera hacer una consulta.')}
          target="_blank"
          rel="noopener noreferrer"
          className="grid size-[42px] shrink-0 place-items-center rounded-full border border-line bg-white/70 text-ink"
          aria-label="Escribir por WhatsApp"
          tabIndex={show ? 0 : -1}
        >
          <WhatsApp size={19} />
        </a>
      </div>
    </div>
  )
}
