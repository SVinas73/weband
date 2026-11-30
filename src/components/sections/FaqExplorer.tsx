'use client'

import { useMemo, useState } from 'react'
import { FaqList } from './FaqList'
import { faqs, type Faq } from '@/content/faqs'
import { cn } from '@/lib/cn'

const cats: (Faq['category'] | 'Todas')[] = ['Todas', 'Reservas', 'Servicios', 'Novias', 'Pagos']

export function FaqExplorer() {
  const [cat, setCat] = useState<(typeof cats)[number]>('Todas')
  const [q, setQ] = useState('')
  const items = useMemo(() => {
    const norm = (s: string) =>
      s
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
    return faqs.filter((f) => (cat === 'Todas' || f.category === cat) && (!q || norm(f.q + ' ' + f.a).includes(norm(q))))
  }, [cat, q])

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorías">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                'rounded-full border px-5 py-2.5 text-sm transition-colors duration-500',
                cat === c ? 'border-ink bg-ink text-cream' : 'border-line bg-cream-50 text-cocoa hover:border-bronze-300',
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative sm:w-72">
          <span className="sr-only">Buscar en preguntas frecuentes</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" className="field rounded-full" maxLength={80} />
        </label>
      </div>
      <div className="mt-10">
        {items.length ? (
          <FaqList key={cat + q} items={items} />
        ) : (
          <p className="py-10 text-center text-cocoa">No encontramos resultados. Probá con otras palabras o escribinos.</p>
        )}
      </div>
    </div>
  )
}
