import type React from "react"

type Feature = {
  title: string
  desc: string
  Icon: React.FC<React.SVGProps<SVGSVGElement>>
}

const Lightning: Feature["Icon"] = (props) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <path
      d="M27 2 8 28h12l-3 18 23-30H27z"
      fill="none"
      stroke="white"
      strokeOpacity="0.25"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
)

const Network: Feature["Icon"] = (props) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
    <g opacity="0.75" stroke="white" strokeOpacity="0.25" strokeWidth="2">
      <circle cx="12" cy="12" r="6" fill="none" />
      <circle cx="52" cy="12" r="6" fill="none" />
      <circle cx="32" cy="32" r="6" fill="none" />
      <circle cx="12" cy="52" r="6" fill="none" />
      <circle cx="52" cy="52" r="6" fill="none" />
      <path d="M18 12h28M12 18l14 14M46 18 32 32M18 52l14-14m14 14L32 32" />
    </g>
  </svg>
)

const Shield: Feature["Icon"] = (props) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
    <path
      d="M32 6 10 14v16c0 12.5 8.7 23.3 21 26 12.3-2.7 21-13.5 21-26V14L32 6z"
      fill="none"
      stroke="white"
      strokeOpacity="0.25"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M20 34l8 8 16-16" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
  </svg>
)

const features: Feature[] = [
  {
    title: "Discovery Intake & Response Automation",
    desc: "Extract, analyze, and draft in seconds.",
    Icon: Lightning,
  },
  {
    title: "Propounded Discovery Generator",
    desc: "Generate targeted discovery from your complaint or petition.",
    Icon: Network,
  },
  {
    title: "Smart Objection Handling",
    desc: "One‑click, jurisdiction‑aware objections with authority.",
    Icon: Shield,
  },
]

export default function FeatureCardsRow() {
  return (
    <section aria-label="Feature cards" className="relative bg-[#06070f]">
      {/* subtle top fade to suggest depth under the previous content */}
      <div className="pointer-events-none absolute inset-x-0 -top-6 h-12 bg-gradient-to-b from-white/5 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 md:px-8 pb-16 md:pb-24">
        {/* scrollable on mobile, grid on desktop */}
        <div className="relative">
          <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible">
            {features.map((f, i) => (
              <article
                key={f.title}
                className="snap-start min-w-[85%] md:min-w-0 rounded-3xl border border-white/10 bg-white/[0.05] p-6 md:p-8 relative overflow-hidden"
              >
                {/* soft vignette and subtle pattern */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_80%_20%,rgba(5,154,244,0.08),transparent)]" />
                <div className="relative">
                  <h4 className="text-white text-lg md:text-xl font-semibold">{f.title}</h4>
                  <p className="mt-2 text-white/70 text-sm md:text-base leading-relaxed">{f.desc}</p>
                </div>
                <div className="absolute right-4 bottom-4 opacity-70">
                  <f.Icon className="h-16 w-16 md:h-20 md:w-20" />
                </div>
              </article>
            ))}
          </div>

          {/* pagination dots (visual only) */}
          <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
            <span className="h-2 w-2 rounded-full bg-[#059af4]" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  )
}
