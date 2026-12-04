"use client"

import { useLanguage } from "./language-context"
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links"

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-0 border-t border-border px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="body-6 text-center text-muted-foreground md:text-left">
          © {currentYear} Jeffrey Dietz. {t("builtWith")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-2 transition-colors duration-300 hover:text-foreground">
            {t("linkedIn")}
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-2 transition-colors duration-300 hover:text-foreground">
            {t("gitHub")}
          </a>
          <a href="/cv" className="inline-flex min-h-11 items-center px-2 transition-colors duration-300 hover:text-foreground">
            {t("viewCv")}
          </a>
          <a href="mailto:jeffreydietz33@gmail.com" className="inline-flex min-h-11 items-center px-2 transition-colors duration-300 hover:text-foreground">
            {t("email")}
          </a>
        </div>
      </div>
    </footer>
  )
}
