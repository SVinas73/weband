import type { Metadata } from 'next'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { GalleryGrid } from '@/components/sections/GalleryGrid'
import { media } from '@/content/media'

export const metadata: Metadata = {
  title: 'Resultados',
  description: 'Galería de trabajos reales: novias, eventos, maquillaje y peinados realizados por Andrea García, maquillaje y peinados.',
}

export default function ResultadosPage() {
  return (
    <>
      <PageHero
        eyebrow="Resultados"
        title={<Lines lines={['Belleza real,', <span key="e">resultados reales</span>]} />}
        description="Descubrí algunos de mis trabajos y la satisfacción de mis clientas. Cada look, una historia."
        image={media.pageHero.resultados}
        crumbs={[{ label: 'Resultados' }]}
      />
      <section className="bg-cream py-[clamp(48px,5vw,min(max(96px,6.667vw),192px))]" aria-label="Galería">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand title="¿Te imaginás con tu look soñado?" />
    </>
  )
}
