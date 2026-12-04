"use client"

import { useRef } from "react"
import Link from "next/link"
import Footer from "./footer"
import { useLanguage } from "./language-context"
import Navigation, { SkipToContent } from "./navigation"
import ProjectVisual from "./project-visual"
import AmbientBackdrop from "./ambient-backdrop"
import { useClipBelowHeader } from "@/lib/use-clip-below-header"
import type { CaseStudy } from "@/lib/work"

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  if (!children) return null
  return (
    <section>
      <h2 className="micro-label mb-3 text-accent">{label}</h2>
      <div className="body-3 text-lg text-muted-foreground">{children}</div>
    </section>
  )
}

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="body-3 flex items-start gap-3 text-lg text-muted-foreground">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const { t, language } = useLanguage()
  const copy = study[language]
  const todos = study.todos.map((todo) => todo[language]).filter(Boolean)
  const visualRef = useRef<HTMLDivElement>(null)
  useClipBelowHeader(visualRef)

  return (
    <>
      <SkipToContent />
      <main id="main" className="relative min-h-screen text-foreground">
        <AmbientBackdrop />
        <Navigation
          activeSection={study.kind === "salesforce" ? "salesforce-cases" : "products"}
          setActiveSection={() => undefined}
        />
        <article className="section-shell relative z-0 isolate pt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))]">
          <div className="section-inner max-w-4xl">
            <p className="micro-label mb-6">
              <Link href="/" className="inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground">
                ← {t("caseStudyBack")}
              </Link>
            </p>
            <p className="micro-label mb-4 text-accent">{t("caseStudyKicker")}</p>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="chip">{copy.badge}</span>
              {copy.client ? (
                <span className="micro-label rounded-lg bg-muted px-3 py-2 text-muted-foreground">{copy.client}</span>
              ) : null}
            </div>
            <h1 className="heading-3 mb-3">{copy.title}</h1>
            {copy.tagline ? <p className="title-2 mb-8 text-muted-foreground">{copy.tagline}</p> : null}

            <div ref={visualRef} className="project-card mb-12 overflow-hidden rounded-2xl border border-white/10">
              <ProjectVisual
                title={copy.title}
                tagline={copy.tagline}
                accent={study.accent}
                screenshot={study.screenshot}
                technologies={study.technologies}
              />
            </div>

            <div className="space-y-10">
              <Field label={t("salesforceCasesProblem")}>
                <p>{copy.problem}</p>
              </Field>
              <Field label={t("salesforceCasesApproach")}>
                {copy.approach ? <p>{copy.approach}</p> : null}
                {copy.approachItems?.length ? <ItemList items={copy.approachItems} /> : null}
              </Field>
              <Field label={t("salesforceCasesDesign")}>
                {copy.designDecisions ? <p>{copy.designDecisions}</p> : null}
                {copy.decisionItems?.length ? <ItemList items={copy.decisionItems} /> : null}
                {!copy.designDecisions && !copy.decisionItems?.length ? (
                  <p className="rounded-xl border border-dashed border-border px-4 py-3 font-mono text-sm text-muted-foreground">
                    {t("caseStudyTodoLabel")}: {todos[1] ?? todos[0]}
                  </p>
                ) : null}
              </Field>
              <Field label={t("salesforceCasesOutcome")}>
                <p>{copy.outcome}</p>
              </Field>
              <div>
                <h2 className="micro-label mb-3 text-accent">{t("salesforceCasesStack")}</h2>
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {todos.length > 0 ? (
              <aside className="mt-12 rounded-2xl border border-dashed border-border p-5">
                <p className="micro-label mb-3 text-accent">{t("caseStudyTodoLabel")}</p>
                <ul className="space-y-2">
                  {todos.map((todo) => (
                    <li key={todo} className="body-6 text-muted-foreground">
                      {todo}
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            <div className="mt-10 flex flex-wrap items-center gap-2">
              {study.links.live ? (
                <a href={study.links.live} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  {t("liveApp")}
                </a>
              ) : null}
              {study.links.code ? (
                <a href={study.links.code} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  {t("viewCode")}
                </a>
              ) : null}
              {study.links.privateRepo ? <span className="chip">{t("privateRepo")}</span> : null}
              <Link href={`/#${study.homeAnchor}`} className="btn-tertiary ml-0 inline-flex min-h-11 items-center sm:ml-2">
                {t("caseStudyHomeLink")}
              </Link>
            </div>
          </div>
        </article>
        <Footer />
      </main>
    </>
  )
}
