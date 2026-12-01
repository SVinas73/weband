'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { Logo } from '@/components/ui/Logo'
import { Calendar, Chat, External, List, Logout, Menu, Close, Sliders, Star } from '@/components/ui/Icons'
import { cn } from '@/lib/cn'

type Props = { children: ReactNode; email: string; badges: { messages: number; reviews: number; pending: number } }

export function AdminShell({ children, email, badges }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const nav = [
    { href: '/admin', label: 'Agenda', icon: Calendar, badge: 0 },
    { href: '/admin/reservas', label: 'Reservas', icon: List, badge: badges.pending },
    { href: '/admin/disponibilidad', label: 'Disponibilidad', icon: Sliders, badge: 0 },
    { href: '/admin/mensajes', label: 'Mensajes', icon: Chat, badge: badges.messages },
    { href: '/admin/opiniones', label: 'Opiniones', icon: Star, badge: badges.reviews },
  ]
  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.replace('/admin/login')
    router.refresh()
  }
  const active = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href))

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex justify-center px-5 pb-8 pt-8">
        <Logo size="sidebar" layout="stacked" href="/admin" />
      </div>
      <nav className="flex-1 px-3" aria-label="Panel">
        <ul className="space-y-1">
          {nav.map(({ href, label, icon: Icon, badge }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active(href) ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-4 py-3 text-[0.9062rem] transition-colors',
                  active(href) ? 'bg-white text-ink shadow-soft' : 'text-cocoa hover:bg-white/60 hover:text-ink',
                )}
              >
                <Icon size={18} className={active(href) ? 'text-bronze' : ''} />
                {label}
                {badge > 0 && <span className="ml-auto rounded-full bg-bronze px-2 py-0.5 text-[0.6875rem] font-medium text-white">{badge}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="space-y-1 border-t border-line-soft p-3">
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-cocoa hover:bg-white/60">
          <External size={16} /> Ver sitio
        </Link>
        <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-cocoa hover:bg-white/60">
          <Logout size={17} /> Cerrar sesión
        </button>
        <p className="truncate px-4 pt-2 text-xs text-mist">{email}</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-dvh bg-cream lg:grid lg:grid-cols-[288px_1fr]">
      <aside className="sticky top-0 hidden h-dvh border-r border-line-soft bg-ivory lg:block">{sidebar}</aside>
      <div className="flex items-center justify-between border-b border-line-soft bg-ivory px-4 py-3 lg:hidden">
        <Logo size="menu" href="/admin" />
        <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-line" aria-label="Abrir menú">
          <Menu />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-ivory shadow-lift">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 grid size-9 place-items-center rounded-full"
              aria-label="Cerrar menú"
            >
              <Close size={18} />
            </button>
            {sidebar}
          </div>
        </div>
      )}
      <main className="min-w-0 px-4 py-6 sm:px-8 lg:px-10 lg:py-10">{children}</main>
    </div>
  )
}

export function AdminHeader({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-serif text-[clamp(32px,3vw,min(max(44px,3.056vw),88px))] font-[320] leading-tight tracking-[-0.02em] text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-cocoa">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
