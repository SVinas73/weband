import { apiError, guard, idParam, json, readJson } from '@/lib/api'
import { deleteMessage, updateMessage } from '@/lib/data/messages'
import { statusPatch } from '@/lib/validation'

const schema = statusPatch(['new', 'read', 'archived'] as const)

export async function PATCH(req: Request, ctx: RouteContext<'/api/admin/messages/[id]'>) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const id = idParam((await ctx.params).id)
  if (!id) return apiError('ID inválido')
  const parsed = await readJson(req, schema)
  if ('error' in parsed) return parsed.error
  await updateMessage(id, parsed.data.status)
  return json({ ok: true })
}

export async function DELETE(req: Request, ctx: RouteContext<'/api/admin/messages/[id]'>) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const id = idParam((await ctx.params).id)
  if (!id) return apiError('ID inválido')
  await deleteMessage(id)
  return json({ ok: true })
}
