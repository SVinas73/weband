import Link from 'next/link'
import { AdminHeader } from '@/components/admin/AdminShell'
import { WeekAgenda } from '@/components/admin/WeekAgenda'
import { BookingList } from '@/components/admin/BookingList'
import { NewBookingButton } from '@/components/admin/NewBookingDialog'
import { bookingStats, listBookings, now } from '@/lib/data/bookings'
import { listBlocks } from '@/lib/data/blocks'
import { getAvailabilitySettings } from '@/lib/data/settings'
import { addDays, formatLongDate, isDateStr, weekday } from '@/lib/time'

export default async function AdminDashboard({ searchParams }: PageProps<'/admin'>) {
  const sp = await searchParams
  const today = now().date
  const base = typeof sp.semana === 'string' && isDateStr(sp.semana) ? sp.semana : today
  const weekStart = addDays(base, -((weekday(base) + 6) % 7))
  const weekEnd = addDays(weekStart, 6)

  const [stats, week, blocks, settings, upcoming] = await Promise.all([
    bookingStats(),
    listBookings({ from: weekStart, to: weekEnd, status: 'all' }),
    listBlocks(weekStart),
    getAvailabilitySettings(),
    listBookings({ from: today, status: 'active', limit: 8 }),
  ])
  const pending = await listBookings({ from: today, status: 'pending', limit: 50 })

  const cards = [
    { label: 'Turnos hoy', value: stats.today },
    { label: 'Pendientes de confirmar', value: stats.pending, href: '/admin/reservas?status=pending' },
    { label: 'Próximas reservas', value: stats.upcoming, href: '/admin/reservas?status=active' },
    { label: 'Realizadas este mes', value: stats.month },
  ]

  return (
    <>
      <AdminHeader title="Agenda" subtitle={formatLongDate(today)} actions={<NewBookingButton defaultDate={today} />} />
      <ul className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => {
          const inner = (
            <>
              <p className="text-[0.75rem] uppercase tracking-[0.16em] text-taupe">{c.label}</p>
              <p className="mt-2 font-serif text-[2.75rem] font-[300] leading-none text-ink">{c.value}</p>
            </>
          )
          return (
            <li key={c.label}>
              {c.href ? (
                <Link href={c.href} className="card-surface block bg-cream-50/70 p-5 transition hover:bg-white">
                  {inner}
                </Link>
              ) : (
                <div className="card-surface bg-cream-50/70 p-5">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[minmax(0,1fr)_360px]">
        <WeekAgenda weekStart={weekStart} today={today} bookings={week} blocks={blocks.filter((b) => b.date <= weekEnd)} settings={settings} />
        <div className="space-y-6">
          <section className="card-surface overflow-hidden bg-cream-50/70">
            <h2 className="border-b border-line-soft px-5 py-4 font-serif text-xl text-ink">Pendientes de confirmar</h2>
            <BookingList bookings={pending} empty="No hay reservas pendientes. ✨" />
          </section>
          <section className="card-surface overflow-hidden bg-cream-50/70">
            <h2 className="border-b border-line-soft px-5 py-4 font-serif text-xl text-ink">Próximas</h2>
            <BookingList bookings={upcoming} empty="No hay próximas reservas." />
          </section>
        </div>
      </div>
    </>
  )
}
