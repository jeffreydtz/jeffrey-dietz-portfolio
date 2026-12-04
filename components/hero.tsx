"use client"

import dynamic from "next/dynamic"
import { useCallback, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import CanvasErrorBoundary from "./canvas-error-boundary"
import { useLanguage } from "./language-context"
import ProjectCardsFallback from "./project-cards-fallback"
import { useClipBelowHeader } from "@/lib/use-clip-below-header"
import { useCanvasMode } from "@/lib/use-motion-prefs"
import { getHeroCards } from "@/lib/work"

const ProjectCardsScene = dynamic(() => import("./three/ProjectCardsScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
})

const MARQUEE_ITEMS = [
  "Apex",
  "Lightning Web Components",
  "Agentforce",
  "Flows",
  "REST API",
  "OAuth 2.0",
  "Batch Apex",
  "SOQL",
  "Claude API",
  "MCP",
  "Computer Vision",
  "Python",
  "FastAPI",
  "Next.js",
  "TypeScript",
  "Supabase",
  "AI Agents",
  "Grok Bot",
  "Azure DevOps",
  "PWA",
]

const SALESFORCE_STACK = ["Apex", "LWC", "Flows", "Integrations"] as const

export default function Hero() {
  const { t, language } = useLanguage()
  const router = useRouter()
  const canvasMode = useCanvasMode()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const cards = useMemo(() => getHeroCards(language), [language])

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }, [])

  const openCard = useCallback(
    (href: string) => {
      if (href.startsWith("/#")) {
        scrollToSection(href.slice(2))
        return
      }
      router.push(href)
    },
    [router, scrollToSection],
  )

  const hovered = cards.find((card) => card.id === hoveredId)
  const badges = [t("accentureBadge"), t("experienceBadge"), t("aiBadge"), t("englishBadge")]
  const use3d = canvasMode === "3d"
  const visualRef = useRef<HTMLDivElement>(null)
  useClipBelowHeader(visualRef)

  return (
    <section
      id="hero"
      className="relative overflow-x-hidden px-4 pt-28 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:flex lg:min-h-[100dvh] lg:items-center lg:overflow-hidden lg:px-8 lg:pt-24 lg:pb-16"
    >
      <div className="section-inner">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="space-y-5 sm:space-y-8 lg:col-span-6 lg:row-start-1">
            <p className="micro-label text-muted-foreground">
              <span className="text-foreground">{t("hello")}</span>
              <span className="mx-3 text-border">·</span>
              <span>{t("heroEyebrow")}</span>
            </p>

            <h1 className="heading-1 hero-heading max-w-[680px] text-4xl sm:text-6xl lg:text-7xl">
              {t("heroTitle")}
            </h1>

            <div>
              <p className="micro-label mb-3 text-accent">{t("salesforceEcosystem")}</p>
              <div className="flex flex-wrap gap-2">
                {SALESFORCE_STACK.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="body-3 max-w-[680px] text-base text-muted-foreground sm:text-lg">{t("heroDescription")}</p>

            <p className="micro-label max-w-[680px] text-muted-foreground">{badges.join("  ·  ")}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-6 sm:pt-2">
              <button type="button" onClick={() => scrollToSection("salesforce-cases")} className="btn-primary px-6 py-3">
                {t("viewWork")}
                <span aria-hidden>→</span>
              </button>
              <button type="button" onClick={() => scrollToSection("contact")} className="btn-tertiary min-h-11 px-2">
                {t("getInTouch")}
              </button>
              <a href="/cv" className="btn-tertiary inline-flex min-h-11 items-center px-2">
                {t("viewCv")}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[640px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <p className="sr-only">{t("heroCardsA11y")}</p>
            <div ref={visualRef} className="hero-visual relative aspect-[4/3] w-full sm:aspect-square">
              <div className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_68%)] blur-3xl" />
              <div className="absolute inset-0">
                {use3d ? (
                  <CanvasErrorBoundary
                    fallback={
                      <ProjectCardsFallback
                        cards={cards}
                        hoveredId={hoveredId}
                        onHover={setHoveredId}
                        onSelect={openCard}
                      />
                    }
                  >
                    <ProjectCardsScene
                      cards={cards}
                      hoveredId={hoveredId}
                      onHover={setHoveredId}
                      onSelect={openCard}
                    />
                  </CanvasErrorBoundary>
                ) : (
                  <ProjectCardsFallback
                    cards={cards}
                    hoveredId={hoveredId}
                    onHover={setHoveredId}
                    onSelect={openCard}
                  />
                )}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
              {cards.map((card) => {
                const active = hoveredId === card.id
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openCard(card.href)}
                    onMouseEnter={() => setHoveredId(card.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(card.id)}
                    onBlur={() => setHoveredId(null)}
                    className={`micro-label inline-flex min-h-11 items-center px-1 transition-colors duration-300 focus-visible:outline-none ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {card.title}
                  </button>
                )
              })}
            </div>
            <p className="micro-label mt-2 text-center text-muted-foreground/80">
              {hovered ? hovered.tagline : use3d ? t("heroCardsHintDesktop") : t("heroCardsHintMobile")}
            </p>
          </div>
          <div className="hero-stats grid max-w-lg grid-cols-3 gap-4 sm:gap-8 lg:col-span-6 lg:row-start-2">
            {[
              { k: t("heroStat1k"), v: t("heroStat1v") },
              { k: t("heroStat2k"), v: t("heroStat2v") },
              { k: t("heroStat3k"), v: t("heroStat3v") },
            ].map((stat) => (
              <div key={stat.v} className="min-w-0">
                <div className="metric-k text-xl sm:text-2xl">{stat.k}</div>
                <div className="micro-label mt-1 leading-4 text-muted-foreground">{stat.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee mt-10 border-y border-border/70 py-4 sm:mt-16">
          <div className="marquee-track gap-12">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`} className="micro-label flex items-center gap-12 text-muted-foreground">
                {item}
                <span className="h-1 w-1 rounded-full bg-foreground/30" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
