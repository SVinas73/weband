import Link from 'next/link'
import { cn } from '@/lib/cn'

export function StatusTabs({ base, current, tabs }: { base: string; current: string; tabs: { value: string; label: string }[] }) {
  return (
    <nav className="mb-6 flex flex-wrap gap-2" aria-label="Filtro">
      {tabs.map((t) => (
        <Link
          key={t.value}
          href={`${base}?status=${t.value}`}
          aria-current={current === t.value ? 'page' : undefined}
          className={cn(
            'rounded-full border px-4 py-2 text-sm transition',
            current === t.value ? 'border-ink bg-ink text-cream' : 'border-line bg-cream-50 text-cocoa hover:border-bronze-300',
          )}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  )
}
