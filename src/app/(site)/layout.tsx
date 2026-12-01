import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileBookingBar } from '@/components/layout/MobileBookingBar'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { RevealManager } from '@/components/motion/RevealManager'
import { PageTransition } from '@/components/motion/PageTransition'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <RevealManager />
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <MobileBookingBar />
      <PageTransition />
    </>
  )
}
