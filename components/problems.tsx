"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { AlarmClock, DollarSign, Target, CalendarDays, AlertTriangle } from "lucide-react"
import type { ComponentType, SVGProps } from "react"

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const PRIMARY = "#059af4" // brand blue
// Palette used across this section (5 colors total):
// #06070f (background - already on page), #ffffff (foreground), #059af4 (primary accent),
// white at various opacities for borders/overlays, and #040d13 as a subtle overlay tone.

const items: { title: string; icon: Icon }[] = [
  { title: "40+ billable hours per case on repetitive drafting", icon: AlarmClock },
  { title: "$15,000 in opportunity cost from senior attorneys doing junior work", icon: DollarSign },
  { title: "20% of objectionable requests that slip through review", icon: Target },
  { title: "2–3 weeks of delays from manual back-and-forth", icon: CalendarDays },
  { title: "Critical document gaps that surface at the worst possible moment", icon: AlertTriangle },
]

export function ProblemsSection() {
  return (
    <section aria-labelledby="problems-heading" className="relative isolate overflow-hidden">
      {/* Background: subtle top fade, grid, and scattered blue squares */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040d13] via-transparent to-transparent opacity-80" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 20%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0) 100%)",
          }}
        />
        <Squares />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16 md:px-8 md:pt-24">
        <h2
          id="problems-heading"
          className="text-balance text-center text-[28px] font-semibold leading-tight tracking-[-0.01em] md:text-5xl"
        >
          <span className="text-white">Still Drafting Discovery Like </span>
          <span className="text-[color:var(--brand)] underline decoration-[color:var(--brand)] decoration-2 underline-offset-4">
            {"It's 1995?"}
          </span>
        </h2>
        <p className="mt-4 text-center text-sm text-white/70 md:text-base">Every discovery cycle costs your firm:</p>

        {/* First row: 3 cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.slice(0, 3).map((it, i) => (
            <ProblemCard key={i} title={it.title} Icon={it.icon} />
          ))}
        </div>

        {/* Second row: 2 cards centered */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:mx-auto md:max-w-3xl md:grid-cols-2">
          {items.slice(3).map((it, i) => (
            <ProblemCard key={i} title={it.title} Icon={it.icon} />
          ))}
        </div>
      </div>

      <style jsx>{`
        :root {
          --brand: ${PRIMARY};
        }
      `}</style>
    </section>
  )
}

function ProblemCard({
  title,
  Icon,
  className,
}: {
  title: string
  Icon: Icon
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-white/10 bg-[rgba(8,15,22,0.6)] p-6 backdrop-blur-md",
        // soft inner shine + drop shadow for depth similar to glass panels
        "shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_-1px_0_0_rgba(0,0,0,0.35)_inset,0_12px_32px_-8px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      <div className="relative flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/80">
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <p className="text-pretty text-base leading-6 text-white/90">{title}</p>
      </div>
    </div>
  )
}

function Squares() {
  const nodes = [
    { top: "8%", left: "12%" },
    { top: "18%", left: "34%" },
    { top: "32%", left: "50%" },
    { top: "20%", right: "18%" },
    { top: "44%", right: "28%" },
    { top: "56%", left: "20%" },
  ] as const

  return (
    <div className="absolute inset-0">
      {nodes.map((pos, i) => (
        <span
          key={i}
          className="absolute h-6 w-6 rounded-[2px] bg-[color:var(--brand)]/30"
          style={pos as React.CSSProperties}
        />
      ))}
    </div>
  )
}
