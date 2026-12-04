import { cn } from "@/lib/utils"

type ProjectVisualProps = {
  title: string
  tagline?: string
  accent: string
  screenshot?: string
  technologies?: string[]
  className?: string
}

export default function ProjectVisual({
  title,
  tagline,
  accent,
  screenshot,
  technologies = [],
  className,
}: ProjectVisualProps) {
  if (screenshot) {
    return (
      <div className={cn("project-visual relative aspect-[16/10] overflow-hidden bg-[#0c0c0c]", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- local screenshots, object-top crop */}
        <img
          src={screenshot}
          alt=""
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
      </div>
    )
  }

  const chips = technologies.slice(0, 3)

  return (
    <div
      className={cn("project-visual relative aspect-[16/10] overflow-hidden", className)}
      style={{
        background: `radial-gradient(120% 90% at 12% -10%, color-mix(in srgb, ${accent} 42%, transparent), transparent 58%), radial-gradient(90% 70% at 100% 100%, color-mix(in srgb, ${accent} 16%, transparent), transparent 52%), #0c0c0c`,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in srgb, ${accent} 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, ${accent} 22%, transparent) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at 30% 20%, black 0%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 20%, black 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-0 left-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase" style={{ color: accent }}>
          {chips[0] ?? "Project"}
        </p>
        <div>
          <p className="heading-6 text-balance text-foreground">{title}</p>
          {tagline ? <p className="title-4 mt-1 text-muted-foreground">{tagline}</p> : null}
          {chips.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {chips.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-black/30 px-2 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-foreground/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
