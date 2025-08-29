type Feature = {
  title: string
  desc: string
  icon: "bolt" | "network" | "shield"
}

const features: Feature[] = [
  {
    title: "Discovery Intake & Response Automation",
    desc: "Extract, analyze, and draft in seconds.",
    icon: "bolt",
  },
  {
    title: "Propounded Discovery Generator",
    desc: "Generate targeted discovery from your complaint or petition.",
    icon: "network",
  },
  {
    title: "Smart Objection Handling",
    desc: "One‑click, jurisdiction‑aware objections with authority.",
    icon: "shield",
  },
]

function Icon({ name, className }: { name: Feature["icon"]; className?: string }) {
  if (name === "bolt") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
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
  }
  if (name === "network") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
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
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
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
}

export default function FeaturesSection() {
  return (
    <section aria-labelledby="features-heading" className="relative bg-[#06070f]">
      <div className="mx-auto max-w-6xl px-6 md:px-8 pt-6 md:pt-10 pb-4">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          <h3
            id="features-heading"
            className="text-pretty text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            Discovery Automation That
            <br className="hidden md:block" />
            Thinks Like Your Best Litigator
          </h3>
          <p className="max-w-prose text-white/70 leading-relaxed">
            LitDraft is more than document automation — it&apos;s an AI legal brain that understands context,
            jurisdiction, and strategy. Drafts sound like your sharpest attorney wrote them, not a template.
          </p>
        </div>
      </div>

      {/* cards row */}
      <div className="mx-auto max-w-6xl px-6 md:px-8 pb-16 md:pb-24">
        <div className="relative">
          <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible">
            {features.map((f) => (
              <article
                key={f.title}
                className="snap-start min-w-[85%] md:min-w-0 rounded-3xl border border-white/10 bg-white/[0.05] p-6 md:p-8 relative overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_80%_20%,rgba(5,154,244,0.08),transparent)]" />
                <div className="relative">
                  <h4 className="text-white text-lg md:text-xl font-semibold">{f.title}</h4>
                  <p className="mt-2 text-white/70 text-sm md:text-base leading-relaxed">{f.desc}</p>
                </div>
                <div className="absolute right-4 bottom-4 opacity-70">
                  <Icon name={f.icon} className="h-16 w-16 md:h-20 md:w-20" />
                </div>
              </article>
            ))}
          </div>

          {/* pagination dots for mobile */}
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
