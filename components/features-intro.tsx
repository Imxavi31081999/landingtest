export default function FeaturesIntro() {
  return (
    <section aria-labelledby="features-intro" className="relative bg-[#06070f]">
      <div className="mx-auto max-w-6xl px-6 md:px-8 pt-6 md:pt-10 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          <h3 id="features-intro" className="text-white text-pretty text-3xl md:text-5xl font-semibold tracking-tight">
            Discovery Automation That
            <br className="hidden md:block" />
            Thinks Like Your Best Litigator
          </h3>
          <p className="text-white/70 leading-relaxed max-w-prose">
            LitDraft is more than document automation — it's an AI legal brain that understands context, jurisdiction,
            and strategy. Drafts sound like your sharpest attorney wrote them, not a template.
          </p>
        </div>
      </div>
    </section>
  )
}
