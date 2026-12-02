import type { Metadata } from 'next'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Logo } from '@/components/ui/Logo'
import { LoginForm } from '@/components/admin/LoginForm'
import { Media } from '@/components/ui/Media'
import { getAdminSession } from '@/lib/auth/session'
import { DEV_ADMIN, adminConfigured, devAdminEnabled } from '@/lib/env'
import { media } from '@/content/media'

export const metadata: Metadata = { title: 'Ingresar · Panel', robots: { index: false, follow: false } }

export default async function LoginPage() {
  if (await getAdminSession()) redirect('/admin')
  const configured = adminConfigured()
  return (
    <main className="grid min-h-dvh bg-cream lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Media slot={media.bookingCta} sizes="(min-width: 1024px) 90vw, 1px" preload />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-cream/30" />
      </div>
      <div className="flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-sm">
          <div className="flex justify-center">
            <Logo size="hero" layout="stacked" />
          </div>
          <h1 className="mt-10 text-center font-serif text-[2.125rem] font-[320] leading-tight tracking-[-0.02em] text-ink">Panel de gestión</h1>
          <p className="mt-2 text-center text-cocoa">Agenda, reservas, disponibilidad y mensajes.</p>
          <div className="mt-8">
            {!configured && !devAdminEnabled() ? (
              <p className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
                El acceso no está configurado. Definí <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD_HASH</code> y <code>SESSION_SECRET</code> en las variables
                de entorno.
              </p>
            ) : (
              <Suspense>
                <LoginForm devHint={devAdminEnabled() ? DEV_ADMIN : undefined} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
