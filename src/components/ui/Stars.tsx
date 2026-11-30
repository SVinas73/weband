import { Star } from './Icons'
import { cn } from '@/lib/cn'

export function Stars({ value = 5, size = 15, className }: { value?: number; size?: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-[3px] text-gold', className)} role="img" aria-label={`${value} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} className={i < value ? '' : 'opacity-25'} />
      ))}
    </span>
  )
}
