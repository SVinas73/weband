'use client'

/**
 * Coordinación con la transición de página: mientras la cortina con el logo
 * está visible, <html data-pt="busy">. Las animaciones de entrada esperan
 * al evento `pt:done` para que se vean cuando la cortina se retira.
 */
export const isTransitionBusy = () => typeof document !== 'undefined' && document.documentElement.dataset.pt === 'busy'

export function whenPageRevealed(cb: () => void): () => void {
  if (!isTransitionBusy()) {
    cb()
    return () => {}
  }
  const handler = () => cb()
  window.addEventListener('pt:done', handler, { once: true })
  return () => window.removeEventListener('pt:done', handler)
}
