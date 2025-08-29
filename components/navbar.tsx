"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="sticky top-4 z-40">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-white/10 bg-[#040d13]/60 backdrop-blur-md">
          <div className="flex items-center justify-between px-5 py-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-block h-6 w-6 rounded-md bg-[#059af4]" aria-hidden="true" />
              <span className="text-sm font-medium tracking-tight text-white">Logoipsum</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-[13px] text-white/70">
              <Link href="#" className="hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Testimonials
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </nav>

            <div className="hidden md:block">
              <Button className="h-9 rounded-xl bg-[#059af4] text-white hover:bg-[#059af4]/90 px-4">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
