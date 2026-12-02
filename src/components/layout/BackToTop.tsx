'use client'

import { scrollToTarget } from '@/components/motion/SmoothScroll'

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      className="group inline-flex items-center gap-2 text-[0.7812rem] text-taupe transition-colors hover:text-ink"
    >
      Volver arriba
      <span className="grid size-8 place-items-center rounded-full border border-line transition-[transform,background-color,border-color] duration-500 group-hover:-translate-y-0.5 group-hover:border-bronze group-hover:bg-bronze group-hover:text-white">
        <svg
          viewBox="0 0 16 16"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" />
        </svg>
      </span>
    </button>
  )
}
