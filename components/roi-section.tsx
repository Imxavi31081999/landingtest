"use client"

const ACCENT = "#059af4"

function Stat({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-white/70">{label}</span>
      <span className="text-2xl md:text-3xl font-semibold text-white">{value}</span>
    </div>
  )
}

function CompareCard({
  title,
  stats,
}: {
  title: string
  stats: { label: string; value: string }[]
}) {
  return (
    <div
      className="rounded-3xl border border-white/10 p-6 md:p-8 lg:p-10 relative overflow-hidden"
      style={{
        // subtle glass gradient to match the reference
        background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          background:
            "radial-gradient(1200px 400px at 10% -20%, rgba(5,154,244,0.12) 0%, transparent 50%), radial-gradient(800px 300px at 90% 120%, rgba(5,154,244,0.08) 0%, transparent 60%)",
        }}
      />
      <div className="relative">
        <h3 className="text-white text-xl md:text-2xl font-semibold">{title}</h3>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stats.map((s) => (
            <Stat key={s.label} label={s.label} value={s.value} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ROISection() {
  // symmetric bars for the ROI visualization
  const bars = [8, 12, 16, 20, 26, 32, 38, 44, 50, 56, 62, 68, 74, 68, 62, 56, 50, 44, 38, 32, 26, 20, 16, 12, 8]

  return (
    <section className="relative w-full py-20 md:py-28">
      {/* top vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(800px 400px at 50% 0%, rgba(5,154,244,0.12), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <header className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-semibold text-white text-balance">The Math Is Undeniable</h2>
          <p className="text-white/70">For a 10-attorney firm handling 200 cases/year:</p>
        </header>

        {/* Compare cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <CompareCard
            title="Before LitDraft"
            stats={[
              { label: "Hours/year on discovery", value: "8,000" },
              { label: "Annual discovery cost", value: "$2.4M" },
            ]}
          />
          <CompareCard
            title="After LitDraft"
            stats={[
              { label: "Hours/year on discovery", value: "400" },
              { label: "Recovered for revenue work", value: "$2.28M" },
            ]}
          />
        </div>

        {/* ROI banner */}
        <div
          className="mt-8 md:mt-10 rounded-3xl border border-white/10 p-8 md:p-10 lg:p-12 relative overflow-hidden"
          style={{
            background:
              "radial-gradient(600px 300px at 15% 50%, rgba(5,154,244,0.14), rgba(5,154,244,0.06) 35%, rgba(5,154,244,0.0) 65%), radial-gradient(600px 300px at 85% 50%, rgba(5,154,244,0.14), rgba(5,154,244,0.06) 35%, rgba(5,154,244,0.0) 65%), linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
          }}
        >
          {/* grid texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundSize: "28px 28px",
              backgroundImage:
                "linear-gradient(transparent 27px, rgba(255,255,255,0.08) 28px), linear-gradient(90deg, transparent 27px, rgba(255,255,255,0.08) 28px)",
            }}
          />
          <div className="relative flex flex-col items-center gap-4">
            <span className="text-[11px] uppercase tracking-[0.18em] font-medium" style={{ color: ACCENT }}>
              In Year One
            </span>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-semibold text-white">11.4x ROI</div>
              <p className="text-white/70">Faster cases. Happier clients. More revenue.</p>
            </div>

            {/* bars + center ring */}
            <div className="mt-6 md:mt-8 w-full max-w-3xl mx-auto flex items-end justify-center">
              <div className="flex items-end justify-center gap-1 md:gap-1.5">
                {bars.map((h, idx) => (
                  <span
                    key={idx}
                    className="w-[6px] md:w-[7px] rounded-full"
                    style={{
                      height: `${h}px`,
                      background: idx === Math.floor(bars.length / 2) ? "rgba(5,154,244,0.9)" : "rgba(5,154,244,0.55)",
                      boxShadow: "0 0 12px rgba(5,154,244,0.35), 0 0 2px rgba(5,154,244,0.6) inset",
                    }}
                  />
                ))}
                <div className="mx-3 md:mx-5 h-16 w-16 md:h-20 md:w-20 rounded-full relative">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      boxShadow: "inset 0 0 0 8px rgba(255,255,255,0.08), inset 0 0 0 2px rgba(255,255,255,0.12)",
                      background:
                        "radial-gradient(circle at 40% 40%, rgba(5,154,244,0.25), rgba(5,154,244,0.05) 60%, transparent 70%)",
                    }}
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
