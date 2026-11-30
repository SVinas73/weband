import { apiError, guard, json, readJson } from '@/lib/api'
import { reviewSchema, isHumanTiming } from '@/lib/validation'
import { createReview } from '@/lib/data/reviews'

export async function POST(req: Request) {
  const blocked = await guard(req, { rate: [3, 30 * 60_000], bucket: 'reviews' })
  if (blocked) return blocked
  const parsed = await readJson(req, reviewSchema)
  if ('error' in parsed) return parsed.error
  const d = parsed.data
  if (d.website || !isHumanTiming(d.startedAt)) return json({ ok: true })
  try {
    await createReview({ name: d.name, email: d.email || undefined, rating: d.rating, text: d.text, service: d.service })
    return json({ ok: true }, 201)
  } catch (e) {
    console.error('[reviews]', e)
    return apiError('No pudimos enviar tu opinión. Intentá nuevamente.', 500)
  }
}
