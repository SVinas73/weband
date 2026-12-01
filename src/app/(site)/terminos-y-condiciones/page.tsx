import type { Metadata } from 'next'
import { LegalPage } from '@/components/sections/LegalPage'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Términos y condiciones' }

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y condiciones" updated="noviembre 2026">
      <p>
        Al reservar un servicio en {site.fullName} aceptás las siguientes condiciones. <strong>Adaptá este texto a tus políticas comerciales.</strong>
      </p>
      <h2>Reservas</h2>
      <ul>
        <li>Las reservas online quedan sujetas a confirmación por parte del estudio, salvo que se indique lo contrario.</li>
        <li>Recibirás un código de reserva y un enlace privado para consultarla o cancelarla.</li>
        <li>Para servicios de novia, grupos y a domicilio puede solicitarse una seña para bloquear la fecha.</li>
      </ul>
      <h2>Cancelaciones y cambios</h2>
      <ul>
        <li>Podés cancelar sin costo hasta 24 horas antes del turno desde el enlace de tu reserva.</li>
        <li>Cancelaciones con menos anticipación o inasistencias pueden implicar la pérdida de la seña.</li>
        <li>Si llegás tarde, haremos lo posible por realizar el servicio completo sin afectar a la siguiente clienta.</li>
      </ul>
      <h2>Precios</h2>
      <p>
        Los precios publicados son orientativos (“desde”) y pueden variar según el largo del cabello, la complejidad del look o el traslado. Se confirman al
        momento de la reserva.
      </p>
      <h2>Salud y alergias</h2>
      <p>Informanos cualquier alergia o sensibilidad antes del servicio. Podemos realizar una prueba previa de productos.</p>
      <h2>Imágenes</h2>
      <p>Con tu consentimiento, podremos publicar fotografías de tu look en este sitio y en mis redes. Podés pedir que se retiren en cualquier momento.</p>
    </LegalPage>
  )
}
