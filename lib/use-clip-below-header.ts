"use client"

import { useLayoutEffect, type RefObject } from "react"

const GAP_PX = 6

export function useClipBelowHeader(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0

    const update = () => {
      frame = 0
      const nav = document.querySelector("nav")
      const navBottom = nav?.getBoundingClientRect().bottom ?? 0
      const rect = el.getBoundingClientRect()
      const overlap = Math.ceil(navBottom - rect.top + GAP_PX)

      if (overlap <= 0) {
        el.style.clipPath = ""
        return
      }
      if (overlap >= rect.height) {
        el.style.clipPath = "inset(100% 0 0 0)"
        return
      }
      el.style.clipPath = `inset(${overlap}px 0 0 0)`
    }

    const queue = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    return () => {
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
      if (frame) window.cancelAnimationFrame(frame)
      el.style.clipPath = ""
    }
  }, [ref])
}
