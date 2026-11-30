import { apiError, guard, idParam, json } from '@/lib/api'
import { deleteBlock } from '@/lib/data/blocks'

export async function DELETE(req: Request, ctx: RouteContext<'/api/admin/blocks/[id]'>) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const id = idParam((await ctx.params).id)
  if (!id) return apiError('ID inválido')
  await deleteBlock(id)
  return json({ ok: true })
}
