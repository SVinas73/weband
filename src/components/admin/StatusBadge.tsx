import { STATUS_LABEL, type BookingStatus } from '@/lib/availability-types'
import { cn } from '@/lib/cn'

export const statusTone: Record<BookingStatus, { badge: string; block: string }> = {
  pending: { badge: 'bg-gold/20 text-bronze-700', block: 'border-gold/60 bg-[#fbecd7] text-bronze-700' },
  confirmed: { badge: 'bg-success/15 text-success', block: 'border-success/40 bg-[#e6eedf] text-[#3f5a3b]' },
  completed: { badge: 'bg-ink/10 text-ink', block: 'border-ink/20 bg-[#ebe4de] text-ink' },
  cancelled: { badge: 'bg-danger/10 text-danger', block: 'border-danger/25 bg-[#f6e3df] text-danger line-through opacity-70' },
  no_show: { badge: 'bg-danger/10 text-danger', block: 'border-danger/25 bg-[#f6e3df] text-danger opacity-70' },
}

export function StatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-1 text-[0.75rem] font-medium', statusTone[status].badge, className)}>{STATUS_LABEL[status]}</span>
  )
}
