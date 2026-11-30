import { zonedToUtc } from './time'

const fmt = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')
const escIcs = (s: string) =>
  s
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/([,;])/g, '\\$1')
    .replace(/[\r]/g, '')

export function buildIcs(opts: {
  uid: string
  date: string
  start: number
  end: number
  tz: string
  title: string
  description: string
  location: string
  url?: string
}) {
  const s = zonedToUtc(opts.date, opts.start, opts.tz)
  const e = zonedToUtc(opts.date, opts.end, opts.tz)
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Andrea Garcia Maquillaje y Peinados//Reservas//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${escIcs(opts.uid)}`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(s)}`,
    `DTEND:${fmt(e)}`,
    `SUMMARY:${escIcs(opts.title)}`,
    `DESCRIPTION:${escIcs(opts.description)}`,
    `LOCATION:${escIcs(opts.location)}`,
    ...(opts.url ? [`URL:${escIcs(opts.url)}`] : []),
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Recordatorio de tu cita con Andrea García',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

export function googleCalendarUrl(opts: { date: string; start: number; end: number; tz: string; title: string; details: string; location: string }) {
  const s = fmt(zonedToUtc(opts.date, opts.start, opts.tz))
  const e = fmt(zonedToUtc(opts.date, opts.end, opts.tz))
  const p = new URLSearchParams({ action: 'TEMPLATE', text: opts.title, dates: `${s}/${e}`, details: opts.details, location: opts.location })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}
