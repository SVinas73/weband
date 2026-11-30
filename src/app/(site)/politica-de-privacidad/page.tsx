import type { Metadata } from 'next'
import { LegalPage } from '@/components/sections/LegalPage'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Política de privacidad' }

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="noviembre 2026">
      <p>
        En {site.fullName} respetamos tu privacidad. Esta política explica qué datos personales recopilamos, para qué los usamos y cuáles son tus derechos.
        <strong> Revisá y adaptá este texto con tu asesor legal según la normativa de tu país</strong> (por ejemplo, Ley N.º 18.331 en Uruguay o Ley 25.326 en
        Argentina).
      </p>
      <h2>Datos que recopilamos</h2>
      <ul>
        <li>Datos de contacto que nos brindás al reservar o escribirnos: nombre, email, teléfono y, si corresponde, dirección del servicio.</li>
        <li>Detalles de tu reserva: servicio, fecha, horario y notas que quieras compartir.</li>
        <li>Opiniones que decidas publicar (tu email nunca se muestra).</li>
        <li>Datos técnicos mínimos (dirección IP) utilizados exclusivamente para seguridad y prevención de abuso.</li>
      </ul>
      <h2>Para qué los usamos</h2>
      <ul>
        <li>Gestionar tus reservas, confirmarlas y enviarte recordatorios.</li>
        <li>Responder tus consultas.</li>
        <li>Mejorar nuestros servicios.</li>
      </ul>
      <p>
        No vendemos ni cedemos tus datos a terceros. Solo los compartimos con proveedores necesarios para operar (por ejemplo, el servicio de envío de emails),
        bajo acuerdos de confidencialidad.
      </p>
      <h2>Cookies</h2>
      <p>Este sitio no utiliza cookies de seguimiento ni publicidad. Solo se usa una cookie técnica y segura para el acceso al panel de administración.</p>
      <h2>Conservación y seguridad</h2>
      <p>
        Conservamos tus datos el tiempo necesario para prestar el servicio y cumplir obligaciones legales. Aplicamos medidas técnicas como cifrado en tránsito
        (HTTPS), controles de acceso y registros mínimos.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Podés solicitar acceso, rectificación o eliminación de tus datos escribiendo a{' '}
        <a href={`mailto:${site.contact.email}`} className="underline">
          {site.contact.email}
        </a>
        .
      </p>
    </LegalPage>
  )
}
