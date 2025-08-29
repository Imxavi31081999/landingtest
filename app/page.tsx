import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { ProblemsSection } from "@/components/problems"
import RealCost from "@/components/real-cost"
import FeaturesSection from "@/components/features-section"
import WhyChoose from "@/components/why-choose"
import ROISection from "@/components/roi-section"
import Testimonials from "@/components/testimonials"
import FinalCtaFooter from "@/components/final-cta-footer"

export default function Page() {
  return (
    <main className="bg-[#06070f] text-white min-h-screen">
      <div className="relative">
        <Navbar />
        <Hero />
        <Stats />
        <ProblemsSection />
        <RealCost />
        <FeaturesSection />
        <WhyChoose />
        <ROISection />
        <Testimonials />
        <FinalCtaFooter />
      </div>
    </main>
  )
}
