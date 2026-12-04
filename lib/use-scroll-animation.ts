"use client"

import { useEffect, useRef, useState } from "react"

function intersectsViewport(node: Element, rootMarginBottom = 0) {
  const rect = node.getBoundingClientRect()
  const vh = window.innerHeight || 0
  return rect.bottom > 0 && rect.top < vh - rootMarginBottom
}

export function useScrollAnimation(options: IntersectionObserverInit = {}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  // Threshold 0: any pixel in view counts. A ratio like 0.12 can never fire on a
  // section taller than ~viewport / 0.12 (Safari/WebKit is strict about this).
  const threshold = options.threshold ?? 0
  const rootMargin = options.rootMargin ?? "0px 0px -8% 0px"
  const root = options.root ?? null

  useEffect(() => {
    const node = ref.current
    if (!node || isVisible) return

    const show = () => setIsVisible(true)

    if (typeof IntersectionObserver === "undefined") {
      show()
      return
    }

    if (intersectsViewport(node)) {
      show()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        show()
        observer.disconnect()
      },
      { threshold, rootMargin, root },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible, threshold, rootMargin, root])

  return { ref, isVisible }
}
