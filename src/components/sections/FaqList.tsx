'use client'

import { useId, useState } from 'react'
import { Plus } from '@/components/ui/Icons'
import type { Faq } from '@/content/faqs'
import { cn } from '@/lib/cn'

export function FaqList({ items, defaultOpen = 0 }: { items: Faq[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const id = useId()
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-serif text-[clamp(19px,1.45vw,min(max(23px,1.597vw),46px))] font-[350] leading-snug text-ink transition-colors group-hover:text-bronze-700">
                  {f.q}
                </span>
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-[transform,background-color,color] duration-500 ease-[var(--ease-luxe)]',
                    isOpen && 'rotate-45 border-bronze bg-bronze text-white',
                  )}
                  aria-hidden
                >
                  <Plus />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-luxe)]',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-7 pr-14 text-[0.9688rem] leading-[1.75] text-cocoa">{f.a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
