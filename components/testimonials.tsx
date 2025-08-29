import styles from "./testimonials-bg.module.css"
import TestimonialCard from "@/components/TestimonialCard" // Ensure TestimonialCard is imported

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="relative overflow-hidden">
      {/* background grid + squares */}
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className="container mx-auto px-4 md:px-8 py-24 md:py-32">
        <h2
          id="testimonials-title"
          className="mb-10 md:mb-14 text-center text-2xl md:text-3xl font-semibold text-white"
        >
          500+ Firms. Zero Regrets.
        </h2>

        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
          <TestimonialCard
            quote="ClientQ saved us 20 hours per case. Clients get it now, and their answers make sense the first time."
            name="Sarah Chen"
            role="Managing Partner, Chen & Associates"
            avatar="/avatar-sarah.png"
            fallback="SC"
          />
          <TestimonialCard
            quote="We haven't had a single discovery sanction since LitDraft."
            name="Marcus Thompson"
            role="Litigation Director"
            avatar="/avatar-marcus.png"
            fallback="MT"
          />
          <TestimonialCard
            quote="It's like having a senior associate who never sleeps."
            name="Jennifer Martinez"
            role="Partner"
            avatar="/avatar-jennifer.png"
            fallback="JM"
          />
        </div>
      </div>
    </section>
  )
}
