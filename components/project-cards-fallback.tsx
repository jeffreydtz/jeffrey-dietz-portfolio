"use client"

import { useEffect, useRef } from "react"
import ProjectVisual from "./project-visual"
import { usePrefersReducedMotion } from "@/lib/use-motion-prefs"
import type { HeroCard } from "@/lib/work"

const SLOTS: Array<{ top: string; left: string; rotate: string; z: number; width: string }> = [
  { top: "28%", left: "16%", rotate: "-2deg", z: 6, width: "64%" },
  { top: "4%", left: "48%", rotate: "12deg", z: 3, width: "44%" },
  { top: "6%", left: "0%", rotate: "-12deg", z: 3, width: "44%" },
  { top: "66%", left: "0%", rotate: "9deg", z: 4, width: "44%" },
  { top: "68%", left: "52%", rotate: "-8deg", z: 4, width: "44%" },
]

function SalesforceCloudBackdrop() {
  return (
    <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="heroCloudGlow" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#4f8cff" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#4f8cff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4f8cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="48" r="42" fill="url(#heroCloudGlow)" />
      <g fill="#4f8cff" opacity="0.38">
        <ellipse cx="50" cy="48" rx="18" ry="12" />
        <ellipse cx="36" cy="50" rx="13" ry="10" />
        <ellipse cx="64" cy="50" rx="12" ry="9.5" />
        <ellipse cx="50" cy="56" rx="16" ry="9" />
      </g>
    </svg>
  )
}

export default function ProjectCardsFallback({
  cards,
  hoveredId,
  reducedMotion: reducedMotionProp,
  onHover,
  onSelect,
}: {
  cards: HeroCard[]
  hoveredId: string | null
  reducedMotion?: boolean
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const clusterRef = useRef<HTMLDivElement>(null)
  const prefersReduced = usePrefersReducedMotion()
  const reducedMotion = reducedMotionProp ?? prefersReduced

  useEffect(() => {
    if (reducedMotion) return
    const cluster = clusterRef.current
    if (!cluster) return

    let frame = 0
    const pointer = { x: 0, y: 0 }
    const scroll = { value: 0 }

    const render = () => {
      const rotY = pointer.x * 10 + scroll.value * 18
      const rotX = pointer.y * -8 + scroll.value * 8
      cluster.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`
      frame = 0
    }

    const queue = () => {
      if (frame) return
      frame = window.requestAnimationFrame(render)
    }

    const onPointer = (event: PointerEvent) => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      queue()
    }

    const onScroll = () => {
      if (window.matchMedia("(max-width: 767px)").matches) {
        scroll.value = 0
        queue()
        return
      }
      scroll.value = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)
      queue()
    }

    onScroll()
    window.addEventListener("pointermove", onPointer, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("scroll", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div className="relative h-full">
        <SalesforceCloudBackdrop />
        <div className="relative grid h-full grid-cols-2 gap-3">
          {cards.slice(0, 4).map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelect(card.href)}
              onMouseEnter={() => onHover(card.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(card.id)}
              onBlur={() => onHover(null)}
              className="hero-card-static group overflow-hidden rounded-xl border border-white/10 text-left"
              aria-label={card.title}
            >
              <ProjectVisual
                title={card.title}
                tagline={card.tagline}
                accent={card.accent}
                screenshot={card.screenshot}
                technologies={card.technologies}
              />
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={stageRef} className="hero-cards-stage relative h-full w-full">
      <SalesforceCloudBackdrop />
      <div ref={clusterRef} className="hero-cards-cluster absolute inset-0">
        {cards.map((card, index) => {
          const slot = SLOTS[index]
          if (!slot) return null
          const active = hoveredId === card.id
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelect(card.href)}
              onMouseEnter={() => onHover(card.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(card.id)}
              onBlur={() => onHover(null)}
              className="hero-card-3d group absolute overflow-hidden rounded-xl text-left"
              aria-label={card.title}
              style={{
                top: slot.top,
                left: slot.left,
                width: slot.width,
                zIndex: active ? 8 : slot.z,
                transform: `rotate(${slot.rotate}) translateZ(${active ? 48 : 0}px) scale(${active ? 1.05 : 1})`,
              }}
            >
              <ProjectVisual
                title={card.title}
                tagline={card.tagline}
                accent={card.accent}
                screenshot={card.screenshot}
                technologies={card.technologies}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
