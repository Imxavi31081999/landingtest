export default function RealCost() {
  return (
    <section aria-labelledby="real-cost-heading" className="relative bg-[#06070f]">
      <div className="mx-auto max-w-6xl px-6 md:px-8 py-10 md:py-14">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-6 md:p-10">
          {/* planet + orbit decoration (decorative) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 md:block"
          >
            <svg width="280" height="170" viewBox="0 0 280 170" fill="none" className="opacity-80">
              <defs>
                <radialGradient
                  id="planetFill"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(170 85) rotate(90) scale(80 80)"
                >
                  <stop offset="0" stopColor="#040d13" />
                  <stop offset="1" stopColor="#0b1620" />
                </radialGradient>
              </defs>
              <circle cx="170" cy="85" r="62" fill="url(#planetFill)" />
              <g opacity="0.35" stroke="white" strokeOpacity="0.25">
                <circle cx="170" cy="85" r="42" />
                <circle cx="170" cy="85" r="30" />
                <circle cx="170" cy="85" r="20" />
              </g>
              <path d="M16 110c52-42 194-42 248 0" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
              <path d="M16 60c52 42 194 42 248 0" stroke="white" strokeOpacity="0.15" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="relative max-w-2xl">
            <h2 id="real-cost-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              The Real Cost
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              While you're reformatting boilerplate objections at 11 PM, your competitors are taking on 3x more cases
              with half the staff.
            </p>
            <p className="mt-4 font-semibold text-white">There&apos;s a better way.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
