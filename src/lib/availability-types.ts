/** Tipos y valores por defecto de la configuración de agenda (compartidos cliente/servidor). */

export type TimeRange = { start: string; end: string }

export type AvailabilitySettings = {
  /** 0 = domingo … 6 = sábado. Lista vacía = cerrado. */
  weekly: Record<'0' | '1' | '2' | '3' | '4' | '5' | '6', TimeRange[]>
  /** Cada cuántos minutos se ofrece un turno */
  slotInterval: number
  /** Minutos libres entre turnos (preparación/limpieza) */
  bufferMin: number
  /** Anticipación mínima para reservar online (horas) */
  minNoticeHours: number
  /** Hasta cuántos días hacia adelante se puede reservar */
  maxAdvanceDays: number
  /** Turnos simultáneos (cantidad de profesionales) */
  capacity: number
  /** Hasta cuántas horas antes la clienta puede cancelar online */
  cancelWindowHours: number
  /** Confirmar automáticamente las reservas web */
  autoConfirm: boolean
}

export const DEFAULT_AVAILABILITY: AvailabilitySettings = {
  weekly: {
    '0': [],
    '1': [{ start: '09:00', end: '20:00' }],
    '2': [{ start: '09:00', end: '20:00' }],
    '3': [{ start: '09:00', end: '20:00' }],
    '4': [{ start: '09:00', end: '20:00' }],
    '5': [{ start: '09:00', end: '20:00' }],
    '6': [{ start: '08:00', end: '18:00' }],
  },
  slotInterval: 30,
  bufferMin: 15,
  minNoticeHours: 12,
  maxAdvanceDays: 120,
  capacity: 1,
  cancelWindowHours: 24,
  autoConfirm: false,
}

export const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const

export const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'] as const
export type BookingStatus = (typeof BOOKING_STATUSES)[number]

export const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
  no_show: 'No asistió',
}
