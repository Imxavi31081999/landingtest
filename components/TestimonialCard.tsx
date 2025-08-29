import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Props = {
  quote: string
  name: string
  role: string
  avatar: string
  fallback: string
}

export default function TestimonialCard({ quote, name, role, avatar, fallback }: Props) {
  return (
    <figure className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] backdrop-blur-sm">
      <blockquote className="text-[15px] leading-relaxed text-white/80">{quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Avatar className="h-10 w-10 ring-1 ring-white/10">
          <AvatarImage src={avatar || "/placeholder.svg"} alt={`${name} portrait`} />
          <AvatarFallback className="bg-white/5 text-white/80">{fallback}</AvatarFallback>
        </Avatar>
        <div className="text-sm">
          <div className="font-medium text-white">{name}</div>
          <div className="text-white/60">{role}</div>
        </div>
      </figcaption>
    </figure>
  )
}
