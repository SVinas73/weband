import 'server-only'
import { env } from './env'
import { brand, site } from '@/content/site'
import type { Booking } from './data/bookings'
import { formatLongDate, toHHMM } from './time'

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const mask = (email: string) => email.replace(/^(.).*(@.*)$/, '$1***$2')

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string }

/** Envía un email vía Resend si hay API key; si no, lo registra (sin datos personales). */
export async function sendEmail(mail: Mail) {
  if (!env.resendApiKey) {
    console.info(`[email:simulado] "${mail.subject}" → ${mask(mail.to)}`)
    return { ok: true, simulated: true }
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.resendApiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.emailFrom, to: [mail.to], subject: mail.subject, html: mail.html, text: mail.text, reply_to: mail.replyTo }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error('[email] error de envío', res.status)
    return { ok: res.ok }
  } catch (e) {
    console.error('[email] fallo de red', e instanceof Error ? e.message : e)
    return { ok: false }
  }
}

function layout(title: string, body: string) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#f8f0ea;font-family:Helvetica,Arial,sans-serif;color:#2a1e17">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffaf6;border-radius:18px;border:1px solid #ece1d7">
  <tr><td style="padding:36px 40px 8px;text-align:center">
    <img src="${esc(env.siteUrl)}/brand/logo-email.png" width="96" height="96" alt="${esc(site.name)}" style="display:block;margin:0 auto 12px;border:0" />
    <div style="font-family:Georgia,serif;font-size:20px;color:#2a1e17">${esc(brand.name)}</div>
    <div style="font-size:20px;letter-spacing:1px;color:#6f4f36;text-transform:uppercase">${esc(brand.subtitle)}</div>
  </td></tr>
  <tr><td style="padding:24px 40px 40px">
    <h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;margin:0 0 16px">${esc(title)}</h1>
    ${body}
  </td></tr></table>
  <p style="font-size:12px;color:#7b6a5d;margin-top:20px">${esc(site.fullName)} · ${esc(site.contact.address)}, ${esc(site.contact.city)}</p>
  </td></tr></table></body></html>`
}

function bookingTable(b: Booking) {
  const rows: [string, string][] = [
    ['Código', b.code],
    ['Servicio', b.service_name],
    ['Fecha', formatLongDate(b.date)],
    ['Horario', `${toHHMM(b.start_min)} – ${toHHMM(b.end_min)} h`],
    ['Lugar', b.location === 'domicilio' ? `A domicilio${b.address ? ` (${b.address})` : ''}` : 'En el estudio'],
  ]
  return `<table role="presentation" width="100%" style="border-collapse:collapse;margin:8px 0 24px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #ece1d7;color:#7b6a5d;font-size:13px">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #ece1d7;text-align:right;font-size:14px">${esc(v)}</td></tr>`,
    )
    .join('')}</table>`
}

const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:#a07855;color:#fff;text-decoration:none;padding:14px 28px;border-radius:999px;font-size:14px">${esc(label)}</a>`

export function manageUrl(code: string, token: string) {
  return `${env.siteUrl}/reserva/${encodeURIComponent(code)}?t=${encodeURIComponent(token)}`
}

export async function emailBookingReceived(b: Booking, token: string) {
  const confirmed = b.status === 'confirmed'
  const title = confirmed ? '¡Tu cita está confirmada!' : '¡Recibimos tu reserva!'
  const intro = confirmed
    ? `Hola ${esc(b.name)}, te esperamos. Estos son los detalles de tu cita:`
    : `Hola ${esc(b.name)}, gracias por elegirnos. Revisaremos tu solicitud y te confirmaremos a la brevedad.`
  const url = manageUrl(b.code, token)
  await sendEmail({
    to: b.email,
    subject: `${title} · ${b.code}`,
    html: layout(
      title,
      `<p style="font-size:15px;line-height:1.6">${intro}</p>${bookingTable(b)}<p style="text-align:center">${button(url, 'Ver o gestionar mi reserva')}</p>`,
    ),
    text: `${title}\n\nCódigo: ${b.code}\nServicio: ${b.service_name}\nFecha: ${formatLongDate(b.date)} ${toHHMM(b.start_min)} h\n\nGestioná tu reserva: ${url}`,
  })
  if (env.notifyEmail) {
    await sendEmail({
      to: env.notifyEmail,
      replyTo: b.email,
      subject: `Nueva reserva ${b.code} — ${b.service_name} ${b.date} ${toHHMM(b.start_min)}`,
      html: layout(
        'Nueva reserva',
        `${bookingTable(b)}<p style="font-size:14px">Clienta: ${esc(b.name)} · ${esc(b.phone)} · ${esc(b.email)}</p>${b.notes ? `<p style="font-size:14px">Notas: ${esc(b.notes)}</p>` : ''}<p>${button(`${env.siteUrl}/admin/reservas`, 'Abrir panel')}</p>`,
      ),
      text: `Nueva reserva ${b.code}: ${b.service_name} ${b.date} ${toHHMM(b.start_min)} — ${b.name} ${b.phone}`,
    })
  }
}

export async function emailBookingStatus(b: Booking) {
  if (b.email.endsWith('.local')) return
  const map: Partial<Record<Booking['status'], [string, string]>> = {
    confirmed: ['¡Tu cita está confirmada!', 'Te esperamos. Si necesitás hacer algún cambio, escribinos.'],
    cancelled: ['Tu cita fue cancelada', 'Si querés reprogramar, podés reservar un nuevo horario cuando quieras.'],
  }
  const m = map[b.status]
  if (!m) return
  await sendEmail({
    to: b.email,
    subject: `${m[0]} · ${b.code}`,
    html: layout(
      m[0],
      `<p style="font-size:15px;line-height:1.6">Hola ${esc(b.name)}, ${esc(m[1])}</p>${bookingTable(b)}<p style="text-align:center">${button(`${env.siteUrl}/reservar`, 'Reservar un nuevo horario')}</p>`,
    ),
    text: `${m[0]}\n${m[1]}\nCódigo: ${b.code}`,
  })
}

export async function emailContactNotification(m: { name: string; email: string; phone?: string; subject: string; message: string }) {
  if (!env.notifyEmail) return
  await sendEmail({
    to: env.notifyEmail,
    replyTo: m.email,
    subject: `Nuevo mensaje: ${m.subject} — ${m.name}`,
    html: layout(
      'Nuevo mensaje de contacto',
      `<p style="font-size:14px">${esc(m.name)} · ${esc(m.email)}${m.phone ? ` · ${esc(m.phone)}` : ''}</p><p style="font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(m.message)}</p>`,
    ),
    text: `${m.name} (${m.email}) — ${m.subject}\n\n${m.message}`,
  })
}
