import styles from "./why-choose.module.css"

const items = [
  "Built by litigators, for litigators — not generic tech people.",
  "AI that understands legal context — not just find‑and‑replace.",
  "State‑specific precision — mapped to every jurisdiction’s requirements.",
  "ClientQ advantage — your clients finally understand what you’re asking.",
  "No setup chaos — import your templates, start drafting in minutes.",
]

export default function WhyChoose() {
  return (
    <section className="relative w-full py-20 md:py-28">
      {/* background continuation: faint grid + vignette */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(1200px 600px at 50% 10%, black, transparent)",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-balance text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Why Firms Choose LitDraft
          <br className="hidden md:block" /> Over Everything Else
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Left: reasons list */}
          <div className="flex flex-col gap-4">
            {items.map((text, i) => {
              const idx = (i + 1).toString().padStart(2, "0")
              const active = i === 0
              return (
                <div
                  key={i}
                  className={[
                    "relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm text-white",
                    "px-5 sm:px-6 py-5 sm:py-6",
                    active ? styles.activeCard : "",
                  ].join(" ")}
                >
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 text-lg md:text-xl font-semibold text-white/30">{idx}</span>
                    <p className={active ? "font-semibold" : "text-white/80"}>{text}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: decorative grid panel with glowing cube */}
          <div
            className={[
              "relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm min-h-[340px] md:min-h-[420px] overflow-hidden",
              styles.panelGrid,
            ].join(" ")}
            aria-hidden="true"
          >
            {/* central cube glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative h-40 w-40">
                <div className="absolute inset-0 rounded-xl bg-[#059af4]/25 blur-2xl" />
                <div className="absolute inset-4 rounded-xl border border-[#059af4]/40 bg-[#059af4]/15" />
                <div className="absolute -top-5 left-1/2 h-4 w-20 -translate-x-1/2 rounded-md bg-[#059af4] shadow-[0_0_40px_#059af4aa]" />
              </div>
            </div>
            {/* spark points and small cube */}
            <div className="absolute right-12 top-10 h-1.5 w-1.5 rounded-full bg-white/80" />
            <div className="absolute right-20 top-14 h-1.5 w-1.5 rounded-full bg-white/60" />
            <div className="absolute bottom-10 right-16 h-5 w-5 rotate-45 border border-[#059af4]/60" />
          </div>
        </div>
      </div>
    </section>
  )
}
