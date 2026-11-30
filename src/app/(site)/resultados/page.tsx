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
        title={
          <Lines
            lines={[
              'Belleza real,',
              <em key="e" className="font-[300] italic">
                resultados reales
              </em>,
            ]}
          />
        }
        description="Descubrí algunos de nuestros trabajos y la satisfacción de nuestras clientas. Cada look, una historia."
        image={media.pageHero.resultados}
        crumbs={[{ label: 'Resultados' }]}
      />
      <section className="bg-cream py-[clamp(48px,5vw,96px)]" aria-label="Galería">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand title="¿Te imaginás con tu look soñado?" />
    </>
  )
}
