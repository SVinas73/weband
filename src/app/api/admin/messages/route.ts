import { NextRequest } from 'next/server'
import { guard, json } from '@/lib/api'
import { listMessages } from '@/lib/data/messages'

export async function GET(req: NextRequest) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const s = req.nextUrl.searchParams.get('status') ?? undefined
  return json({ ok: true, messages: await listMessages(['new', 'read', 'archived', 'all'].includes(s ?? '') ? s : undefined) })
}
