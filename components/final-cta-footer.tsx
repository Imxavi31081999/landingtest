"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function FinalCtaFooter() {
  return (
    <footer className="relative border-t border-white/5">
      <CtaPanel />
      <SiteFooter />
    </footer>
  )
}

function CtaPanel() {
  return (
    <section aria-labelledby="cta-title" className="container mx-auto px-4 md:px-8 pt-16 md:pt-24">
      <h2 className="mb-8 text-center text-2xl md:text-3xl font-semibold text-white" style={{ color: "#ffffff" }}>
        500+ Firms. Zero Regrets.
      </h2>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 md:px-12 md:py-14">
        {/* right decorative device/planet-like glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden md:block w-1/2">
          <div className="absolute right-6 top-6 h-56 w-56 rounded-full bg-white/[0.03] blur-0 ring-1 ring-white/10" />
          <div className="absolute right-10 top-24 h-40 w-40 rounded-full border border-white/10" />
          <div className="absolute right-24 top-16 h-10 w-10 rounded-full bg-white/[0.06]" />
        </div>

        <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">
          <div>
            <h3 id="cta-title" className="text-3xl md:text-4xl font-semibold leading-tight text-balance">
              Ready To Reclaim Your Nights And Weekends?
            </h3>
            <p className="mt-4 text-white/70">
              Forward-thinking firms have already switched. Don&apos;t let competitors outpace you.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button className="rounded-xl bg-[#059af4] hover:bg-[#059af4]/90 text-white px-5">Book Your Demo</Button>
              <Button variant="secondary" className="rounded-xl bg-white/10 hover:bg-white/15 text-white px-5">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-10 md:py-14">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-md bg-white/10 ring-1 ring-white/15" aria-hidden="true" />
          <span className="text-white/90 font-medium">Logoipsum</span>
        </div>

        <nav aria-label="Legal" className="flex items-center gap-6 text-sm text-white/60">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Terms Of Service
          </a>
        </nav>
      </div>

      <div className="mt-8 flex items-center justify-between gap-6 flex-wrap text-sm text-white/60">
        <p>© 2025 LitDraft. All Rights Reserved.</p>
        <div className="flex items-center gap-2">
          <Social icon={<Facebook className="h-4 w-4" aria-hidden="true" />} label="Facebook" />
          <Social icon={<Instagram className="h-4 w-4" aria-hidden="true" />} label="Instagram" />
          <Social icon={<Twitter className="h-4 w-4" aria-hidden="true" />} label="X / Twitter" />
          <Social icon={<Linkedin className="h-4 w-4" aria-hidden="true" />} label="LinkedIn" />
        </div>
      </div>
    </div>
  )
}

function Social({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/80 hover:text-white"
      role="button"
    >
      {icon}
    </a>
  )
}
