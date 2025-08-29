export function Stats() {
  const items = [
    { value: "47 Sec", label: "Average time to draft complete discovery set" },
    { value: "600+", label: "Jurisdiction-specific templates" },
    { value: "99.7%", label: "Compliance accuracy" },
    { value: "$2.3M", label: "Additional settlements captured by our firms" },
  ]

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-0 md:[&>div]:px-8 md:[&>div:not(:first-child)]:border-l md:[&>div:not(:first-child)]:border-white/10">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-start md:items-center text-left md:text-center">
            <div className="text-3xl md:text-4xl font-semibold text-[#059af4]">{item.value}</div>
            <p className="mt-2 text-sm leading-relaxed text-[#a9a8ac]">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
