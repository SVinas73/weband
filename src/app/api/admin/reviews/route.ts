import { NextRequest } from 'next/server'
import { guard, json } from '@/lib/api'
import { listReviews } from '@/lib/data/reviews'

export async function GET(req: NextRequest) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const s = req.nextUrl.searchParams.get('status') ?? 'all'
  return json({ ok: true, reviews: await listReviews(['pending', 'approved', 'rejected', 'all'].includes(s) ? s : 'all') })
}
