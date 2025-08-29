import styles from "./hero.module.css"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className={`${styles.beams} pointer-events-none absolute inset-0`} aria-hidden="true" />
      <div className={`${styles.grid} pointer-events-none absolute inset-0`} aria-hidden="true" />
      <Squares />
      <Planet />

      <div className="relative mx-auto max-w-5xl px-6 pt-24 md:pt-28 lg:pt-32 text-center">
        <p className="text-sm md:text-base text-white/80">In Minutes, Not Months.</p>

        <h1 className="text-balance mt-4 text-4xl md:text-6xl lg:text-7xl leading-tight md:leading-[1.1] font-semibold tracking-tight">
          Turn Discovery Hell Into
          <br className="hidden md:block" />
          Discovery Done.
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-pretty text-[15px] md:text-base leading-relaxed text-[#a9a8ac]">
          LitDraft&apos;s AI drafts jurisdiction-perfect discovery requests, responses, and objections 50x faster —
          while your competitors are still copying and pasting.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button className="h-12 rounded-xl bg-[#059af4] text-white hover:bg-[#059af4]/90 px-6 text-[15px]">
            Book Your Demo
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-xl border-white/15 bg-[#040d13]/60 hover:bg-[#040d13]/80 text-white px-6 text-[15px]"
          >
            Start Free Trial
          </Button>
        </div>
      </div>
    </section>
  )
}

function Squares() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* subtle blue squares around headline area */}
      <div className="absolute left-[8%] top-[26%] size-10 bg-[#059af4]/10 rounded-sm" />
      <div className="absolute left-[26%] top-[18%] size-8 bg-[#059af4]/10 rounded-sm" />
      <div className="absolute right-[22%] top-[26%] size-10 bg-[#059af4]/10 rounded-sm" />
      <div className="absolute right-[14%] top-[38%] size-8 bg-[#059af4]/10 rounded-sm" />
      <div className="absolute left-[32%] top-[46%] size-6 bg-[#059af4]/10 rounded-sm" />
    </div>
  )
}

function Planet() {
  return (
    <div className="pointer-events-none absolute right-8 md:right-24 top-[58%] translate-y-[-40%]" aria-hidden="true">
      <svg
        width="260"
        height="220"
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-70"
      >
        <defs>
          <radialGradient
            id="g1"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(140 120) rotate(90) scale(80 80)"
          >
            <stop offset="0" stopColor="#040d13" />
            <stop offset="1" stopColor="#06070f" />
          </radialGradient>
          <filter id="f0" x="40" y="40" width="200" height="200" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>
        <g filter="url(#f0)">
          <ellipse cx="140" cy="120" rx="68" ry="60" fill="url(#g1)" />
        </g>
        <circle cx="192" cy="124" r="4" fill="#ffffff" />
        <path d="M20 80c70-40 200-32 220 20" stroke="#e5e4e9" strokeOpacity="0.25" />
        <path d="M22 90c70-40 200-32 218 30" stroke="#e5e4e9" strokeOpacity="0.15" />
      </svg>
    </div>
  )
}
