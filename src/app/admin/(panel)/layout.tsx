import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AdminShell } from '@/components/admin/AdminShell'
import { getAdminSession } from '@/lib/auth/session'
import { unreadCount } from '@/lib/data/messages'
import { pendingReviewsCount } from '@/lib/data/reviews'
import { bookingStats } from '@/lib/data/bookings'

export const metadata: Metadata = { title: 'Panel', robots: { index: false, follow: false } }

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  // Defensa en profundidad: además del proxy, se valida la sesión en el servidor.
  const session = await getAdminSession()
  if (!session) redirect('/admin/login')
  const [messages, reviews, stats] = await Promise.all([unreadCount(), pendingReviewsCount(), bookingStats()])
  return (
    <AdminShell email={session.email} badges={{ messages, reviews, pending: stats.pending }}>
      {children}
    </AdminShell>
  )
}
