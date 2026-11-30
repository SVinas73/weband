import type { Metadata } from 'next'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { ContactForm } from '@/components/forms/ContactForm'
import { Clock, External, Instagram, Mail, MapPin, Phone, WhatsApp } from '@/components/ui/Icons'
import { media } from '@/content/media'
import { site, whatsappLink } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escribinos por WhatsApp, email o completá el formulario. Te respondemos a la brevedad.',
}

export default function ContactoPage() {
  const cards = [
    { icon: WhatsApp, label: 'WhatsApp', value: site.contact.phoneDisplay, href: whatsappLink('¡Hola Andrea!'), external: true },
    { icon: Mail, label: 'Email', value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: 'Teléfono', value: site.contact.phoneDisplay, href: `tel:+${site.contact.whatsapp}` },
    { icon: Instagram, label: 'Instagram', value: '@andreagarcia', href: site.social.instagram, external: true },
  ]
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={
          <Lines
            lines={[
              'Hablemos de',
              <em key="e" className="font-[300] italic">
                tu próximo evento
              </em>,
            ]}
          />
        }
        description="Escribinos con tu consulta, la fecha de tu evento o lo que necesites. Te respondemos dentro de las 24 horas hábiles."
        image={media.pageHero.contacto}
        crumbs={[{ label: 'Contacto' }]}
      />
      <section className="bg-cream py-[clamp(48px,5vw,96px)]">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-8">
            <ul className="grid gap-3 sm:grid-cols-2" data-reveal="stagger">
              {cards.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex h-full flex-col gap-4 rounded-[20px] border border-line-soft bg-cream-50/70 p-5 transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-0.5 hover:bg-white hover:shadow-soft"
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-blush text-bronze-700 transition-colors group-hover:bg-bronze group-hover:text-white">
                      <Icon size={19} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.16em] text-taupe">{label}</span>
                      <span className="mt-1 block break-all text-[15px] text-ink">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="card-surface p-7" data-reveal="up">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-bronze" />
                <h2 className="font-serif text-2xl text-ink">Horarios</h2>
              </div>
              <dl className="mt-5 divide-y divide-line-soft">
                {site.hoursDisplay.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3 text-[15px]">
                    <dt className="text-cocoa">{h.days}</dt>
                    <dd className="text-right text-ink">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <a
              href={site.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-[22px] border border-line-soft"
              data-reveal="up"
            >
              <div className="relative aspect-[16/9] bg-[radial-gradient(circle_at_62%_48%,#e2cfbd_0,#efe3da_28%,#f6eee7_60%)]">
                <svg className="absolute inset-0 size-full text-line" viewBox="0 0 400 225" aria-hidden preserveAspectRatio="none">
                  <g fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M0 160 Q120 120 200 140 T400 110" />
                    <path d="M0 60 Q140 90 220 70 T400 80" />
                    <path d="M80 0 Q100 110 70 225" />
                    <path d="M250 0 Q240 120 290 225" />
                    <path d="M330 0 Q310 90 360 225" strokeDasharray="3 4" />
                  </g>
                </svg>
                <span className="absolute left-[62%] top-[48%] grid -translate-x-1/2 -translate-y-full place-items-center">
                  <span className="pulse-ring absolute size-10 rounded-full bg-bronze/30" />
                  <span className="relative grid size-11 place-items-center rounded-full bg-bronze text-white shadow-lift">
                    <MapPin size={20} />
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 bg-cream-50 p-5">
                <span>
                  <span className="block text-[15px] text-ink">{site.contact.address}</span>
                  <span className="block text-sm text-taupe">{site.contact.city}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm text-ink">
                  Cómo llegar <External />
                </span>
              </div>
            </a>
          </div>
          <div>
            <h2 className="mb-6 font-serif text-[clamp(28px,2.4vw,38px)] font-[330] text-ink">Envianos un mensaje</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
