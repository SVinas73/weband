export type Faq = { q: string; a: string; category: 'Reservas' | 'Servicios' | 'Novias' | 'Pagos' }

export const faqs: Faq[] = [
  {
    category: 'Reservas',
    q: '¿Con cuánta anticipación tengo que reservar?',
    a: 'Para eventos sociales te recomiendo reservar con al menos 2 semanas de anticipación. Para novias y temporadas altas (noviembre a marzo), entre 3 y 6 meses antes, porque trabajo sola y tomo pocos eventos por día.',
  },
  {
    category: 'Reservas',
    q: '¿Cómo reservo mi cita?',
    a: 'Desde el botón "Reservar cita" elegís el servicio, el día y el horario disponible, y completás tus datos. Recibís un código de reserva y un link para gestionarla. También podés escribirme por WhatsApp.',
  },
  {
    category: 'Reservas',
    q: '¿Puedo cancelar o cambiar mi reserva?',
    a: 'Sí. Con el link que recibís al reservar podés cancelar tu turno hasta 24 horas antes sin costo. Para cambiar de fecha, cancelá y reservá nuevamente o escribime y te ayudo.',
  },
  {
    category: 'Servicios',
    q: '¿Hacés servicio a domicilio?',
    a: 'Sí, me traslado a tu casa, hotel o salón. El servicio a domicilio tiene un recargo según la zona. Indicalo al reservar en "Lugar del servicio".',
  },
  {
    category: 'Servicios',
    q: '¿Qué productos usás?',
    a: 'Trabajo con marcas profesionales de alta gama, hipoalergénicas y de larga duración. Si tenés alguna alergia o sensibilidad, contame y adapto los productos.',
  },
  {
    category: 'Servicios',
    q: '¿Cuánto dura el maquillaje?',
    a: 'Con mi técnica de preparación y sellado, el maquillaje se mantiene impecable entre 10 y 14 horas. Además te dejo un kit de retoque.',
  },
  {
    category: 'Servicios',
    q: '¿Tengo que ir con el pelo lavado?',
    a: 'Para la mayoría de los peinados te recomiendo venir con el cabello lavado el día anterior y bien seco, sin productos. Si tu peinado necesita otra preparación, te aviso al confirmar.',
  },
  {
    category: 'Novias',
    q: '¿La prueba de novia es obligatoria?',
    a: 'No es obligatoria, pero la recomiendo mucho: es el momento para definir el look con calma. Si contratás el servicio para novias completo, el valor de la prueba se descuenta.',
  },
  {
    category: 'Novias',
    q: '¿Atendés también a la familia y damas de honor?',
    a: 'Sí. Como trabajo sola, organizo los horarios con anticipación según la cantidad de personas y la hora de la ceremonia, para que todas estén listas a tiempo. Consultame por disponibilidad para grupos.',
  },
  {
    category: 'Pagos',
    q: '¿Qué medios de pago aceptás?',
    a: 'Efectivo, transferencia bancaria y tarjetas de débito y crédito. Para novias y grupos pido una seña para confirmar la fecha.',
  },
  {
    category: 'Pagos',
    q: '¿Es necesario dejar una seña?',
    a: 'Para servicios de novia, grupos y a domicilio pido una seña del 30% para bloquear la fecha. Los servicios en el estudio se abonan el mismo día.',
  },
]
