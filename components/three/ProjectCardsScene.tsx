"use client"

import { Suspense, useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Image as DreiImage } from "@react-three/drei"
import * as THREE from "three"
import { useInView } from "@/lib/use-in-view"
import { usePrefersReducedMotion } from "@/lib/use-motion-prefs"
import type { HeroCard } from "@/lib/work"

const CARD_W = 1.62
const CARD_H = 1.02

const SLOTS: Array<{
  position: [number, number, number]
  rotation: [number, number, number]
}> = [
  { position: [-1.18, 0.72, 0.12], rotation: [0.1, -0.34, -0.05] },
  { position: [1.08, 0.82, -0.38], rotation: [-0.08, 0.36, 0.05] },
  { position: [0.02, -0.02, 0.58], rotation: [0.03, 0.06, -0.02] },
  { position: [-1.08, -0.78, -0.18], rotation: [0.1, -0.22, 0.04] },
  { position: [1.16, -0.68, 0.08], rotation: [-0.09, 0.26, -0.04] },
]

function hexToRgb(hex: string): [number, number, number] {
  const raw = hex.replace("#", "")
  const value = Number.parseInt(raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw, 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ")
  let line = ""
  let cursorY = y
  let lines = 0
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, cursorY)
      line = word
      cursorY += lineHeight
      lines += 1
      if (lines >= 2) break
    } else {
      line = next
    }
  }
  if (lines < 3 && line) ctx.fillText(line, x, cursorY)
}

function makePosterUrl(card: HeroCard) {
  const width = 1024
  const height = 640
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")
  if (!ctx) return ""

  const [r, g, b] = hexToRgb(card.accent)
  ctx.fillStyle = "#0c0c0c"
  ctx.fillRect(0, 0, width, height)

  const glow = ctx.createRadialGradient(width * 0.18, height * 0.08, 20, width * 0.18, height * 0.08, width * 0.72)
  glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.48)`)
  glow.addColorStop(1, "rgba(0, 0, 0, 0)")
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.95)`
  ctx.fillRect(0, 0, width, 6)

  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
  ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace"
  ctx.fillText((card.technologies[0] ?? "PROJECT").toUpperCase(), 56, 92)

  ctx.fillStyle = "#f5f5f5"
  ctx.font = "700 54px ui-sans-serif, system-ui, sans-serif"
  wrapText(ctx, card.title, 56, 280, width - 112, 64)

  ctx.fillStyle = "#b8b8b8"
  ctx.font = "500 26px ui-sans-serif, system-ui, sans-serif"
  wrapText(ctx, card.tagline, 56, 380, width - 112, 34)

  let chipX = 56
  ctx.font = "600 16px ui-monospace, SFMono-Regular, Menlo, monospace"
  for (const tech of card.technologies.slice(0, 3)) {
    const label = tech.toUpperCase()
    const tw = ctx.measureText(label).width
    ctx.fillStyle = "rgba(255,255,255,0.08)"
    ctx.fillRect(chipX, height - 90, tw + 28, 36)
    ctx.strokeStyle = "rgba(255,255,255,0.16)"
    ctx.strokeRect(chipX, height - 90, tw + 28, 36)
    ctx.fillStyle = "rgba(245,245,245,0.9)"
    ctx.fillText(label, chipX + 14, height - 66)
    chipX += tw + 40
  }

  return canvas.toDataURL("image/png")
}

function CardMesh({
  card,
  slot,
  hovered,
  reducedMotion,
  onHover,
  onSelect,
}: {
  card: HeroCard
  slot: (typeof SLOTS)[number]
  hovered: boolean
  reducedMotion: boolean
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const group = useRef<THREE.Group>(null)
  const targetPos = useRef(new THREE.Vector3(...slot.position))
  const targetScale = useRef(new THREE.Vector3(1, 1, 1))
  const color = useMemo(() => new THREE.Color(card.accent), [card.accent])
  const imageUrl = useMemo(
    () => card.screenshot ?? makePosterUrl(card),
    [card],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const floatY = reducedMotion ? 0 : Math.sin(t * 0.65 + slot.position[0]) * 0.055
    targetPos.current.set(
      slot.position[0],
      slot.position[1] + floatY + (hovered ? 0.08 : 0),
      slot.position[2] + (hovered ? 0.28 : 0),
    )
    group.current.position.lerp(targetPos.current, 0.12)
    const scale = hovered ? 1.07 : 1
    targetScale.current.set(scale, scale, scale)
    group.current.scale.lerp(targetScale.current, 0.12)
  })

  return (
    <group ref={group} position={slot.position} rotation={slot.rotation}>
      <mesh position={[0, 0, -0.012]} scale={[1.03, 1.04, 1]}>
        <planeGeometry args={[CARD_W, CARD_H]} />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.55 : 0.22} />
      </mesh>
      <DreiImage
        url={imageUrl}
        radius={0.045}
        scale={[CARD_W, CARD_H]}
        toneMapped={false}
        onPointerOver={(event) => {
          event.stopPropagation()
          onHover(card.id)
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={(event) => {
          event.stopPropagation()
          onHover(null)
          document.body.style.cursor = ""
        }}
        onClick={(event) => {
          event.stopPropagation()
          onSelect(card.href)
        }}
      />
    </group>
  )
}

function Scene({
  cards,
  hoveredId,
  reducedMotion,
  onHover,
  onSelect,
}: {
  cards: HeroCard[]
  hoveredId: string | null
  reducedMotion: boolean
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const group = useRef<THREE.Group>(null)
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = window.scrollY / Math.max(window.innerHeight, 1)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useFrame((state) => {
    if (!group.current) return
    const pointerX = reducedMotion ? 0 : state.pointer.x
    const pointerY = reducedMotion ? 0 : state.pointer.y
    const scroll = reducedMotion ? 0 : scrollRef.current
    const targetY = scroll * 0.85 + pointerX * 0.42
    const targetX = scroll * 0.22 + pointerY * 0.22
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.08
  })

  return (
    <>
      <ambientLight intensity={0.85} />
      <pointLight position={[2.4, 1.8, 3]} intensity={0.45} color="#4f8cff" />
      <group ref={group}>
        {cards.map((card, index) => {
          const slot = SLOTS[index]
          if (!slot) return null
          return (
            <CardMesh
              key={card.id}
              card={card}
              slot={slot}
              hovered={hoveredId === card.id}
              reducedMotion={reducedMotion}
              onHover={onHover}
              onSelect={onSelect}
            />
          )
        })}
      </group>
    </>
  )
}

export default function ProjectCardsScene({
  cards,
  hoveredId,
  onHover,
  onSelect,
}: {
  cards: HeroCard[]
  hoveredId: string | null
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const { ref, inView } = useInView()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    return () => {
      document.body.style.cursor = ""
    }
  }, [])

  return (
    <div ref={ref} className="relative h-full w-full canvas-3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0.05, 4.6], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
          failIfMajorPerformanceCaveat: false,
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
        frameloop={inView ? "always" : "never"}
      >
        <Suspense fallback={null}>
          <Scene
            cards={cards.slice(0, SLOTS.length)}
            hoveredId={hoveredId}
            reducedMotion={reducedMotion}
            onHover={onHover}
            onSelect={onSelect}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
