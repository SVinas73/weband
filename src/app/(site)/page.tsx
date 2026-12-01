import { Hero } from '@/components/home/Hero'
import { ServicesSection } from '@/components/home/ServicesSection'
import { AboutSection } from '@/components/home/AboutSection'
import { ResultsSection } from '@/components/home/ResultsSection'
import { TestimonialsCard } from '@/components/home/TestimonialsCard'
import { BookingCta } from '@/components/home/BookingCta'
import { getPublicTestimonials } from '@/lib/data/reviews'

export default async function HomePage() {
  const items = await getPublicTestimonials()
  return (
    <>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <ResultsSection />
      <section aria-label="Opiniones y reservas" className="bg-cream pt-[clamp(28px,1.3vw,min(max(40px,2.778vw),80px))]">
        <div className="container-x grid gap-[clamp(16px,2.9vw,min(max(44px,3.056vw),88px))] lg:grid-cols-[1.094fr_1fr]">
          <TestimonialsCard items={items} />
          <BookingCta />
        </div>
      </section>
    </>
  )
}
