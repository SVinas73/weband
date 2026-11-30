import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from '@/components/ui/Icons'
import { BrandMark } from '@/components/ui/Logo'

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className="grain relative grid min-h-[86vh] place-items-center overflow-hidden bg-blush px-6 pt-[var(--header-h)] text-center">
        <div>
          <BrandMark size={120} priority className="mx-auto shadow-lift" />
          <p className="eyebrow mt-8">Error 404</p>
          <h1 className="h-page mt-4 text-ink">
            Esta página <em className="font-[300] italic">no existe</em>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-cocoa">Puede que el enlace haya cambiado. Te ayudamos a encontrar lo que buscás.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">
              Volver al inicio <ArrowRight size={15} className="btn-arrow" />
            </Link>
            <Link href="/servicios" className="btn btn-outline">
              Ver servicios
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
