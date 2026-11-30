import { z } from 'zod'
import { serviceSlugs } from '@/content/services'
import { BOOKING_STATUSES } from './availability-types'
import { isDateStr } from './time'

// Quita caracteres de control (excepto saltos de línea / tab).
const CTRL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g
const clean = (s: string) => s.replace(CTRL, '').trim()

const text = (min: number, max: number, msg: string) =>
  z
    .string(msg)
    .transform(clean)
    .pipe(z.string().min(min, msg).max(max, `Máximo ${max} caracteres`))

const optionalText = (max: number) =>
  z
    .string()
    .transform(clean)
    .pipe(z.string().max(max, `Máximo ${max} caracteres`))
    .optional()
    .transform((v) => (v ? v : undefined))

const email = z
  .string('Ingresá tu email')
  .transform((s) => clean(s).toLowerCase())
  .pipe(z.email('Email inválido').max(160))
const phone = z
  .string('Ingresá tu teléfono')
  .transform(clean)
  .pipe(z.string().regex(/^\+?[\d\s()-]{7,20}$/, 'Teléfono inválido'))

/** Campos anti-spam: honeypot vacío + tiempo mínimo de llenado. */
const antiSpam = {
  website: z.string().max(0, 'Spam detectado').optional(),
  startedAt: z.number().int().optional(),
}

export const isHumanTiming = (startedAt?: number, minMs = 2500) => !startedAt || Date.now() - startedAt >= minMs

export const dateSchema = z.string().refine(isDateStr, 'Fecha inválida')
export const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Horario inválido')

export const bookingSchema = z
  .object({
    service: z.enum(serviceSlugs, 'Elegí un servicio'),
    date: dateSchema,
    time: timeSchema,
    name: text(2, 80, 'Ingresá tu nombre'),
    email,
    phone,
    location: z.enum(['estudio', 'domicilio']).default('estudio'),
    address: optionalText(200),
    eventType: optionalText(60),
    people: z.coerce.number().int().min(1).max(12).default(1),
    notes: optionalText(800),
    acceptPolicy: z.literal(true, 'Tenés que aceptar la política de cancelación'),
    ...antiSpam,
  })
  .refine((d) => d.location !== 'domicilio' || (d.address && d.address.length >= 5), {
    path: ['address'],
    message: 'Indicá la dirección para el servicio a domicilio',
  })

export const cancelSchema = z.object({ token: z.string().min(20).max(100) })

export const contactSchema = z.object({
  name: text(2, 80, 'Ingresá tu nombre'),
  email,
  phone: z
    .string()
    .transform(clean)
    .pipe(z.string().regex(/^(\+?[\d\s()-]{7,20})?$/, 'Teléfono inválido'))
    .optional(),
  subject: z.enum(['Consulta general', 'Novias', 'Eventos y grupos', 'Servicio a domicilio', 'Otro'], 'Elegí un motivo'),
  message: text(10, 2000, 'Contanos tu consulta (mínimo 10 caracteres)'),
  consent: z.literal(true, 'Necesitamos tu consentimiento para responderte'),
  ...antiSpam,
})

export const reviewSchema = z.object({
  name: text(2, 60, 'Ingresá tu nombre'),
  email: z.union([email, z.literal('')]).optional(),
  rating: z.coerce.number().int().min(1, 'Elegí una puntuación').max(5),
  text: text(20, 800, 'Contanos tu experiencia (mínimo 20 caracteres)'),
  service: optionalText(80),
  ...antiSpam,
})

export const loginSchema = z.object({
  email: z
    .string()
    .transform((s) => clean(s).toLowerCase())
    .pipe(z.string().max(160)),
  password: z.string().min(1, 'Ingresá tu contraseña').max(200),
})

export const adminBookingPatch = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  adminNotes: z.string().transform(clean).pipe(z.string().max(1000)).nullable().optional(),
})

export const adminBookingCreate = z.object({
  service: z.enum(serviceSlugs),
  date: dateSchema,
  time: timeSchema,
  name: text(2, 80, 'Ingresá el nombre'),
  email: z.union([email, z.literal('')]).transform((v) => v || 'sin-email@andreagarcia.local'),
  phone,
  location: z.enum(['estudio', 'domicilio']).default('estudio'),
  address: optionalText(200),
  eventType: optionalText(60),
  people: z.coerce.number().int().min(1).max(12).default(1),
  notes: optionalText(800),
  status: z.enum(['pending', 'confirmed']).default('confirmed'),
})

const range = z.object({ start: timeSchema, end: timeSchema }).refine((r) => r.start < r.end, 'El inicio debe ser anterior al fin')

export const availabilitySchema = z.object({
  weekly: z.object({
    '0': z.array(range).max(4),
    '1': z.array(range).max(4),
    '2': z.array(range).max(4),
    '3': z.array(range).max(4),
    '4': z.array(range).max(4),
    '5': z.array(range).max(4),
    '6': z.array(range).max(4),
  }),
  slotInterval: z.coerce
    .number()
    .int()
    .refine((n) => [10, 15, 20, 30, 45, 60].includes(n), 'Intervalo inválido'),
  bufferMin: z.coerce.number().int().min(0).max(120),
  minNoticeHours: z.coerce
    .number()
    .int()
    .min(0)
    .max(24 * 30),
  maxAdvanceDays: z.coerce.number().int().min(1).max(730),
  capacity: z.coerce.number().int().min(1).max(20),
  cancelWindowHours: z.coerce
    .number()
    .int()
    .min(0)
    .max(24 * 14),
  autoConfirm: z.boolean(),
})

export const blockSchema = z
  .object({
    date: dateSchema,
    allDay: z.boolean(),
    start: timeSchema.optional(),
    end: timeSchema.optional(),
    reason: optionalText(120),
  })
  .refine((b) => b.allDay || (b.start && b.end && b.start < b.end), { path: ['end'], message: 'Rango horario inválido' })

export const statusPatch = <T extends readonly [string, ...string[]]>(values: T) => z.object({ status: z.enum(values) })
