'use client'

import { ChevronLeft, ChevronRight } from '@/components/ui/Icons'
import { cn } from '@/lib/cn'

export type DayInfo = { date: string; available: boolean; count: number }

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const WEEK = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

type Props = {
  year: number
  month: number // 1-12
  days: DayInfo[] | null
  today: string | null
  selected: string | null
  canPrev: boolean
  canNext: boolean
  loading: boolean
  onPrev: () => void
  onNext: () => void
  onSelect: (date: string) => void
}

export function Calendar({ year, month, days, today, selected, canPrev, canNext, loading, onPrev, onNext, onSelect }: Props) {
  const first = new Date(Date.UTC(year, month - 1, 1))
  const offset = (first.getUTCDay() + 6) % 7
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const map = new Map(days?.map((d) => [d.date, d]) ?? [])

  return (
    <div className="select-none">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-[clamp(24px,1.9vw,min(max(30px,2.083vw),60px))] font-[340] text-ink" aria-live="polite">
          {MONTHS[month - 1]} <span className="text-taupe">{year}</span>
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            className="grid size-10 place-items-center rounded-full border border-line text-ink transition hover:bg-white disabled:opacity-30"
            aria-label="Mes anterior"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="grid size-10 place-items-center rounded-full border border-line text-ink transition hover:bg-white disabled:opacity-30"
            aria-label="Mes siguiente"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center" role="grid" aria-label="Calendario de disponibilidad">
        {WEEK.map((w) => (
          <div key={w} className="pb-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-taupe" role="columnheader">
            {w}
          </div>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <div key={`b${i}`} aria-hidden />
        ))}
        {Array.from({ length: total }, (_, i) => {
          const date = `${year}-${String(month).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`
          const info = map.get(date)
          const available = !!info?.available
          const isSel = selected === date
          const isToday = today === date
          return (
            <button
              key={date}
              type="button"
              role="gridcell"
              disabled={!available || loading}
              aria-selected={isSel}
              aria-label={`${i + 1} de ${MONTHS[month - 1]}${available ? `, ${info!.count} horarios disponibles` : ', sin disponibilidad'}`}
              onClick={() => onSelect(date)}
              className={cn(
                'relative grid aspect-square place-items-center rounded-full text-[0.9375rem] transition-[background-color,color,transform,box-shadow] duration-300',
                loading && !days && 'animate-pulse bg-sand/50',
                available && !isSel && 'bg-cream-50 text-ink hover:scale-105 hover:bg-white hover:shadow-soft',
                !available && 'cursor-not-allowed text-mist/60 line-through decoration-mist/40',
                isSel && 'scale-105 bg-bronze text-white shadow-[0_10px_24px_-12px_rgb(111_79_54/0.9)]',
              )}
            >
              {i + 1}
              {isToday && <span className={cn('absolute bottom-[18%] size-1 rounded-full', isSel ? 'bg-white' : 'bg-bronze')} aria-hidden />}
            </button>
          )
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-5 text-[0.75rem] text-taupe">
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-full border border-line bg-cream-50" /> Disponible
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-full bg-bronze" /> Seleccionado
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-bronze" /> Hoy
        </span>
      </div>
    </div>
  )
}
