"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import LanguageSwitcher from "./language-switcher"
import { useLanguage } from "./language-context"
import { cn } from "@/lib/utils"

const SECTION_IDS = [
  "about",
  "experience",
  "salesforce-cases",
  "workflow",
  "products",
  "skills",
  "contact",
] as const

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export function SkipToContent() {
  const { t } = useLanguage()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-foreground"
    >
      {t("skipToContent")}
    </a>
  )
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [heroLeft, setHeroLeft] = useState(false)
  const { t } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === "/"
  const scrolled = !isHome || heroLeft
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const sections = useMemo(
    () => [
      { id: "about", label: t("about") },
      { id: "experience", label: t("experience") },
      { id: "salesforce-cases", label: t("salesforceCasesNav") },
      { id: "workflow", label: t("workflowNav") },
      { id: "products", label: t("personalProjectsNav") },
      { id: "skills", label: t("skills") },
      { id: "contact", label: t("contact") },
    ],
    [t],
  )

  useEffect(() => {
    if (!isHome) return

    const hero = document.getElementById("hero")
    const heroObserver = hero
      ? new IntersectionObserver(([entry]) => setHeroLeft(!entry.isIntersecting), {
          threshold: 0,
          rootMargin: "-12px 0px 0px 0px",
        })
      : null
    if (hero && heroObserver) heroObserver.observe(hero)

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visible[0]?.target.id
        if (id) setActiveSection(id)
      },
      { rootMargin: "-24% 0px -58% 0px", threshold: [0, 0.2, 0.5, 1] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) sectionObserver.observe(el)
    })

    return () => {
      heroObserver?.disconnect()
      sectionObserver.disconnect()
    }
  }, [isHome, setActiveSection])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const menu = menuRef.current
    const first = menu?.querySelector<HTMLElement>("button")
    first?.focus()

    const focusables = () => {
      const items = [
        hamburgerRef.current,
        ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("button") ?? []),
      ].filter((node): node is HTMLButtonElement => Boolean(node))
      return items
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setIsOpen(false)
        hamburgerRef.current?.focus()
        return
      }
      if (event.key !== "Tab") return
      const nodes = focusables()
      if (nodes.length === 0) return
      const current = document.activeElement
      const index = nodes.findIndex((node) => node === current)
      const nextIndex = event.shiftKey
        ? (index <= 0 ? nodes.length - 1 : index - 1)
        : (index === nodes.length - 1 || index === -1 ? 0 : index + 1)
      event.preventDefault()
      nodes[nextIndex]?.focus()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsOpen(false)
    if (!isHome) {
      router.push(`/#${sectionId}`)
      return
    }
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const handleHomeClick = () => {
    setIsOpen(false)
    setActiveSection("about")
    if (!isHome) {
      router.push("/")
      return
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <nav className="pointer-events-none fixed top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] left-[max(0.75rem,env(safe-area-inset-left))] z-[120] isolate md:top-4">
        <div
          className={cn(
            "pointer-events-auto glass-nav mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl px-3 sm:px-4 transition-shadow duration-300",
            scrolled && "shadow-[0_16px_48px_-24px_rgba(0,0,0,0.8)]",
          )}
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className="group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg"
            aria-label="JD Home"
          >
            <span className="heading-6 tracking-tight text-foreground">JD</span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavClick(section.id)}
                aria-current={activeSection === section.id ? "true" : undefined}
                className={cn(
                  "title-4 min-h-11 rounded-lg px-3 py-2 transition-colors duration-300 focus-visible:outline-none",
                  activeSection === section.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {section.label}
              </button>
            ))}
            <LanguageSwitcher />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
            >
              <span
                className={cn(
                  "absolute top-[14px] left-2.5 h-0.5 w-6 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute top-[21px] left-2.5 h-0.5 w-6 bg-foreground transition-opacity duration-300",
                  isOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute top-[28px] left-2.5 h-0.5 w-6 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen && "-translate-y-1.5 -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[110] bg-black lg:hidden"
          id="mobile-nav"
          style={{ transform: "translateZ(0)" }}
        >
          <button
            type="button"
            className="absolute inset-0"
            aria-label="Close menu"
            onClick={() => {
              setIsOpen(false)
              hamburgerRef.current?.focus()
            }}
          />
          <div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="relative flex max-h-dvh flex-col overflow-y-auto px-6 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]"
          >
            {sections.map((section, index) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavClick(section.id)}
                aria-current={activeSection === section.id ? "true" : undefined}
                className={cn(
                  "menu-link-in heading-5 min-h-14 border-b border-border py-5 text-left",
                  activeSection === section.id ? "text-accent" : "text-foreground",
                )}
                style={{ animationDelay: `${Math.min(index * 60, 360)}ms` }}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}
