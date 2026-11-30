export type Faq = { q: string; a: string; category: 'Reservas' | 'Servicios' | 'Novias' | 'Pagos' }

export const faqs: Faq[] = [
  {
    category: 'Reservas',
    q: '¿Con cuánta anticipación tengo que reservar?',
    a: 'Para eventos sociales recomendamos reservar con al menos 2 semanas de anticipación. Para novias y temporadas altas (noviembre a marzo), entre 3 y 6 meses antes para asegurar la fecha.',
  },
  {
    category: 'Reservas',
    q: '¿Cómo reservo mi cita?',
    a: 'Desde el botón "Reservar cita" elegís el servicio, el día y el horario disponible, y completás tus datos. Recibís un código de reserva y un link para gestionarla. También podés escribirnos por WhatsApp.',
  },
  {
    category: 'Reservas',
    q: '¿Puedo cancelar o cambiar mi reserva?',
    a: 'Sí. Con el link que recibís al reservar podés cancelar tu turno hasta 24 horas antes sin costo. Para cambiar de fecha, cancelá y reservá nuevamente o escribinos y te ayudamos.',
  },
  {
    category: 'Servicios',
    q: '¿Hacen servicio a domicilio?',
    a: 'Sí, nos trasladamos a tu casa, hotel o salón. El servicio a domicilio tiene un recargo según la zona. Indicalo al reservar en "Lugar del servicio".',
  },
  {
    category: 'Servicios',
    q: '¿Qué productos utilizan?',
    a: 'Trabajamos con marcas profesionales de alta gama, hipoalergénicas y de larga duración. Si tenés alguna alergia o sensibilidad, contanos y adaptamos los productos.',
  },
  {
    category: 'Servicios',
    q: '¿Cuánto dura el maquillaje?',
    a: 'Con nuestra técnica de preparación y sellado, el maquillaje se mantiene impecable entre 10 y 14 horas. Además te dejamos un kit de retoque.',
  },
  {
    category: 'Servicios',
    q: '¿Tengo que ir con el pelo lavado?',
    a: 'Para la mayoría de los peinados recomendamos venir con el cabello lavado el día anterior y bien seco, sin productos. Si tu peinado requiere otra preparación, te avisamos al confirmar.',
  },
  {
    category: 'Novias',
    q: '¿La prueba de novia es obligatoria?',
    a: 'No es obligatoria pero la recomendamos mucho: es el momento para definir el look con calma. Si contratás el servicio de novia completo, el valor de la prueba se descuenta.',
  },
  {
    category: 'Novias',
    q: '¿Atienden también a la familia y damas de honor?',
    a: 'Sí, coordinamos servicios para grupos. Organizamos horarios y, si es necesario, sumamos más profesionales del equipo para que todas estén listas a tiempo.',
  },
  {
    category: 'Pagos',
    q: '¿Qué medios de pago aceptan?',
    a: 'Aceptamos efectivo, transferencia bancaria y tarjetas de débito y crédito. Para novias y grupos se solicita una seña para confirmar la fecha.',
  },
  {
    category: 'Pagos',
    q: '¿Es necesario dejar una seña?',
    a: 'Para servicios de novia, grupos y servicios a domicilio solicitamos una seña del 30% para bloquear la fecha. Los servicios en el estudio se abonan el mismo día.',
  },
]
