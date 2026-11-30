import 'server-only'

const isProd = process.env.NODE_ENV === 'production'

export const env = {
  isProd,
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  databaseUrl: process.env.DATABASE_URL || 'file:./data/andrea-garcia.db',
  databaseAuthToken: process.env.DATABASE_AUTH_TOKEN || undefined,
  timezone: process.env.BUSINESS_TIMEZONE || 'America/Montevideo',
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || '',
  resendApiKey: process.env.RESEND_API_KEY || '',
  emailFrom: process.env.EMAIL_FROM || 'Andrea García <onboarding@resend.dev>',
  notifyEmail: process.env.NOTIFY_EMAIL || '',
}

/** Credenciales de desarrollo: SOLO con `next dev` y si no configuraste las tuyas. */
export const DEV_ADMIN = { email: 'admin@andreagarcia.com', password: 'andrea-dev-2026' }
export const adminConfigured = () => Boolean(env.adminEmail && env.adminPasswordHash)
export const devAdminEnabled = () => process.env.NODE_ENV === 'development' && !adminConfigured()
