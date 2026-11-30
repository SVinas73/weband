'use client'

/** Helper de fetch para el panel (JSON + manejo de errores + redirección si expira la sesión). */
export async function adminFetch<T = unknown>(url: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, ...rest } = init
  const res = await fetch(url, {
    ...rest,
    headers: { ...(json !== undefined ? { 'Content-Type': 'application/json' } : {}), ...rest.headers },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  })
  if (res.status === 401) {
    // Al recargar, el proxy detecta la sesión vencida y redirige al login con ?next=
    window.location.reload()
    throw new Error('Sesión expirada')
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok || body.ok === false) {
    const fields = body.fields ? ` (${Object.values(body.fields).join(', ')})` : ''
    throw new Error((body.error ?? 'Error') + fields)
  }
  return body as T
}
