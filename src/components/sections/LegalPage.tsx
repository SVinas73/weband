import type { ReactNode } from 'react'
import { PageHero, Lines } from './PageHero'

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legales" title={<Lines lines={[title]} />} description={`Última actualización: ${updated}`} crumbs={[{ label: title }]} />
      <section className="bg-cream py-[clamp(48px,5vw,96px)]">
        <div className="container-x">
          <article className="mx-auto max-w-[72ch] text-[16px] leading-[1.8] text-cocoa [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-[28px] [&_h2]:font-[340] [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </article>
        </div>
      </section>
    </>
  )
}
