/**
 * Opiniones destacadas (fijas). Las opiniones que dejan las clientas
 * desde /opiniones se moderan en /admin/opiniones y, al aprobarlas,
 * se suman automáticamente a las del sitio.
 */
export type Testimonial = {
  name: string
  text: string
  rating: number
  service?: string
  date?: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Lucía Fernández',
    text: 'Una experiencia increíble. Me sentí súper cómoda y el resultado fue perfecto. ¡Totalmente recomendable!',
    rating: 5,
    service: 'Maquillaje para Novias',
  },
  {
    name: 'Camila Rodríguez',
    text: 'El peinado aguantó intacto toda la fiesta, bailé hasta las 5 de la mañana. Todas me preguntaban quién me había peinado.',
    rating: 5,
    service: 'Peinados Elegantes',
  },
  {
    name: 'Valentina Méndez',
    text: 'Desde la prueba hasta el día de la boda, todo fue calidez y profesionalismo. Me vi en las fotos y me reconocí, pero en mi mejor versión.',
    rating: 5,
    service: 'Maquillaje para Novias',
  },
  {
    name: 'Sofía Martínez',
    text: 'Fuimos con mi mamá y mis hermanas para el casamiento de mi prima. Andrea organizó todo a la perfección y llegamos a tiempo, divinas.',
    rating: 5,
    service: 'Eventos Especiales',
  },
  {
    name: 'Agustina Pereira',
    text: 'Tengo la piel muy sensible y fue la primera vez que un maquillaje no me irritó. Natural, luminoso y duró todo el día.',
    rating: 5,
    service: 'Maquillaje Profesional',
  },
  {
    name: 'Martina Silva',
    text: 'Reservar fue facilísimo desde la web y Andrea me confirmó enseguida. El estudio es hermoso y la atención, impecable.',
    rating: 5,
    service: 'Maquillaje Social',
  },
]
