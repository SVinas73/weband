import type { ReactNode } from 'react'

export function Field({
  label,
  name,
  error,
  children,
  hint,
  optional,
}: {
  label: string
  name: string
  error?: string
  children: ReactNode
  hint?: string
  optional?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label} {optional && <span className="normal-case tracking-normal text-mist">(opcional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[0.8125rem] text-taupe">{hint}</p>}
      {error && (
        <p id={`${name}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

/** Campo trampa para bots: invisible para personas y lectores de pantalla. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        No completar
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
