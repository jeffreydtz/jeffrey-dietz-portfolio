"use client"

import { useLanguage } from "./language-context"
import Reveal from "./reveal"
import UniversityLogo from "./university-logo"

export default function About() {
  const { t } = useLanguage()

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="about" className="section-shell">
      <div className="section-inner">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="space-y-6 md:col-span-4">
            <p className="micro-label text-accent">01</p>
            <h2 className="heading-3">{t("aboutTitle")}</h2>
            <nav className="space-y-2">
              {[
                { id: "experience", label: t("experience") },
                { id: "salesforce-cases", label: t("salesforceCasesNav") },
                { id: "workflow", label: t("workflowNav") },
                { id: "products", label: t("personalProjectsNav") },
                { id: "skills", label: t("skills") },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="title-4 block min-h-11 w-full rounded-lg px-3 py-2 text-left text-muted-foreground transition-colors duration-300 hover:bg-muted hover:text-foreground"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </Reveal>

          <div className="space-y-6 md:col-span-8">
            <Reveal>
              <p className="body-3 text-lg text-muted-foreground">{t("aboutParagraph1")}</p>
              <p className="body-3 mt-6 text-lg text-muted-foreground">{t("aboutParagraph2")}</p>
              <p className="body-3 mt-6 text-lg text-muted-foreground">{t("aboutParagraph3")}</p>
            </Reveal>

            <div className="grid gap-4 pt-8">
              <Reveal>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="title-3 mb-3">{t("professionalFocus")}</h3>
                  <p className="body-6 text-muted-foreground">{t("professionalFocusText")}</p>
                </div>
              </Reveal>

              <Reveal>
                <div id="education" className="glass-card scroll-mt-24 rounded-2xl p-6">
                  <h3 className="title-3 mb-4">{t("education")}</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-xl border border-border p-4 sm:gap-4">
                      <UniversityLogo src="/logos/uai.png" name="Universidad Abierta Interamericana" />
                      <div className="min-w-0">
                        <p className="title-3">{t("educationTitle")}</p>
                        <p className="body-6 mt-1 text-muted-foreground">{t("educationSubtitle")}</p>
                        <p className="body-6 mt-2 text-muted-foreground">{t("educationCourses")}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-xl border border-border p-4 sm:gap-4">
                      <UniversityLogo src="/logos/austral.png" name="Universidad Austral" />
                      <div className="min-w-0">
                        <p className="title-3">{t("universityDegreeTitle")}</p>
                        <p className="body-6 mt-1 text-muted-foreground">{t("universityDegreeSubtitle")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="title-3 mb-4">{t("certifications")}</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="body-6">
                      <strong className="font-medium text-foreground">{t("certGoFluent")}</strong>
                    </li>
                    <li className="body-6">{t("certCambridge")}</li>
                    <li className="body-6">{t("certDELF")}</li>
                    <li className="body-6">{t("certSalesforce")}</li>
                    <li className="body-6 border-t border-border pt-3">
                      <strong className="font-medium text-foreground">{t("languagesBilingual")}</strong>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="title-3 mb-3">{t("workApproach")}</h3>
                  <p className="body-6 text-muted-foreground">{t("workApproachText")}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
