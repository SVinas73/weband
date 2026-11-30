import { Suspense } from 'react'
import { AdminHeader } from '@/components/admin/AdminShell'
import { BookingsTable } from '@/components/admin/BookingsTable'
import { NewBookingButton } from '@/components/admin/NewBookingDialog'
import { listBookings, now } from '@/lib/data/bookings'
import { BOOKING_STATUSES, type BookingStatus } from '@/lib/availability-types'
import { isDateStr } from '@/lib/time'

export default async function ReservasAdmin({ searchParams }: PageProps<'/admin/reservas'>) {
  const sp = await searchParams
  const str = (k: string) => (typeof sp[k] === 'string' ? (sp[k] as string) : undefined)
  const s = str('status') ?? 'all'
  const status = (['all', 'active', ...BOOKING_STATUSES] as string[]).includes(s) ? (s as BookingStatus | 'all' | 'active') : 'all'
  const from = str('from') && isDateStr(str('from')!) ? str('from') : undefined
  const to = str('to') && isDateStr(str('to')!) ? str('to') : undefined
  const q = str('q')?.slice(0, 80)
  const bookings = await listBookings({ status, from, to, q })
  return (
    <>
      <AdminHeader
        title="Reservas"
        subtitle={`${bookings.length} resultado${bookings.length === 1 ? '' : 's'}`}
        actions={<NewBookingButton defaultDate={now().date} />}
      />
      <Suspense>
        <BookingsTable bookings={bookings} />
      </Suspense>
    </>
  )
}
