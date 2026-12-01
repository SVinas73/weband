import { NextResponse, type NextRequest } from 'next/server'
import { verifySessionToken, SESSION_COOKIE } from '@/lib/auth/token'

/**
 * Proxy (antes "middleware"):
 *  1. Content-Security-Policy estricta con nonce por request.
 *  2. Protección de /admin y /api/admin (sesión firmada).
 */
export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl

  // ── Panel de administración ────────────────────────────────
  const adminPage = pathname.startsWith('/admin') && pathname !== '/admin/login'
  const adminApi = pathname.startsWith('/api/admin') && pathname !== '/api/admin/login'
  if (adminPage || adminApi) {
    const session = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value)
    if (!session) {
      if (adminApi) return NextResponse.json({ ok: false, error: 'No autorizado' }, { status: 401 })
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      url.search = `?next=${encodeURIComponent(pathname + search)}`
      return NextResponse.redirect(url)
    }
  }
  if (pathname.startsWith('/api/')) return NextResponse.next()

  // ── CSP con nonce ──────────────────────────────────────────
  const nonce = btoa(crypto.randomUUID())
  const dev = process.env.NODE_ENV === 'development'
  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' blob: data:`,
    `font-src 'self' data:`,
    `media-src 'self' blob: data:`,
    `connect-src 'self'${dev ? ' ws: wss:' : ''}`,
    `frame-src https://www.youtube-nocookie.com https://player.vimeo.com`,
    `worker-src 'self' blob:`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `manifest-src 'self'`,
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')

  const headers = new Headers(req.headers)
  headers.set('x-nonce', nonce)
  headers.set('Content-Security-Policy', csp)
  const res = NextResponse.next({ request: { headers } })
  res.headers.set('Content-Security-Policy', csp)
  return res
}

export const config = {
  matcher: [
    // El panel siempre pasa por el control de sesión (incluidos los prefetch).
    '/admin/:path*',
    '/api/admin/:path*',
    {
      source:
        '/((?!_next/static|_next/image|media/|brand/|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml|.*\\.(?:jpe?g|png|webp|avif|gif|svg|mp4|webm)$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
