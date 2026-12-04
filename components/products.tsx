"use client"

import Link from "next/link"
import { useLanguage } from "./language-context"
import ProjectVisual from "./project-visual"
import Reveal from "./reveal"
import { earlyWork, featuredProducts, moreProducts, type Product } from "@/lib/products"
import { caseStudySlugForProduct } from "@/lib/work"

function ProductLinks({ product }: { product: Product }) {
  const { t } = useLanguage()
  const caseStudySlug = caseStudySlugForProduct(product.id)
  return (
    <div className="flex flex-wrap items-center gap-2">
      {caseStudySlug ? (
        <Link href={`/work/${caseStudySlug}`} className="btn-ghost">
          {t("viewCaseStudy")}
        </Link>
      ) : null}
      {product.links.live ? (
        <a
          href={product.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          {t("liveApp")}
        </a>
      ) : null}
      {product.links.code ? (
        <a
          href={product.links.code}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          {t("viewCode")}
        </a>
      ) : null}
      {product.links.privateRepo ? (
        <span className="chip">{t("privateRepo")}</span>
      ) : null}
    </div>
  )
}

function ProductCard({
  product,
  featured = false,
}: {
  product: Product
  featured?: boolean
}) {
  const { language } = useLanguage()
  const content = product[language]
  const caseStudySlug = caseStudySlugForProduct(product.id)
  const visual = (
    <ProjectVisual
      title={content.title}
      tagline={content.tagline}
      accent={product.accent}
      screenshot={product.screenshot}
      technologies={product.technologies}
    />
  )

  return (
    <article
      id={`product-${product.id}`}
      className="project-card group glass-card scroll-mt-24 overflow-hidden rounded-2xl"
    >
      <div className={featured ? "grid lg:grid-cols-2 lg:items-stretch" : ""}>
        {caseStudySlug ? (
          <Link href={`/work/${caseStudySlug}`} className="block overflow-hidden" aria-label={content.title}>
            {visual}
          </Link>
        ) : product.links.live ? (
          <a
            href={product.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden"
            aria-label={content.title}
          >
            {visual}
          </a>
        ) : (
          <div className="overflow-hidden">{visual}</div>
        )}
        <div className={`p-5 sm:p-6 lg:p-8 ${featured ? "flex flex-col justify-center" : ""}`}>
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className={featured ? "heading-5" : "title-1"}>{content.title}</h3>
              <p className="title-4 mt-1 text-muted-foreground">{content.tagline}</p>
            </div>
            <span className="chip shrink-0">{content.status}</span>
          </div>
          <p className="body-6 mb-6 text-muted-foreground">{content.description}</p>
          {content.features.length > 0 ? (
            <ul className={`mb-6 ${featured ? "grid gap-2 md:grid-cols-2" : "space-y-2"}`}>
              {content.features.map((feature) => (
                <li key={feature} className="body-6 flex items-start gap-3 text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mb-6">
            <ProductLinks product={product} />
          </div>
          <div className="flex flex-wrap gap-2">
            {product.technologies.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Products() {
  const { t, language } = useLanguage()
  const featured = [
    ...featuredProducts.filter((project) => project.id === "salesforce-content-bot"),
    ...featuredProducts.filter((project) => project.id !== "salesforce-content-bot"),
  ]

  return (
    <section id="products" className="section-shell">
      <div className="section-inner">
        <Reveal>
          <p className="micro-label mb-4 text-accent">{t("productsKicker")}</p>
          <h2 className="heading-3 mb-4">{t("personalProjectsTitle")}</h2>
          <p className="body-3 mb-12 max-w-[680px] text-lg text-muted-foreground">{t("personalProjectsDescription")}</p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal
              key={project.id}
              delayMs={Math.min(index * 70, 280)}
              className={project.featured ? "lg:col-span-2" : undefined}
            >
              <ProductCard product={project} featured={Boolean(project.featured)} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <Reveal>
            <h3 className="heading-4 mb-3">{t("sideProjectsTitle")}</h3>
            <p className="body-6 mb-10 max-w-[680px] text-muted-foreground">{t("sideProjectsDescription")}</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {moreProducts.map((project, index) => (
              <Reveal key={project.id} delayMs={Math.min(index * 60, 240)}>
                <ProductCard product={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <h3 className="heading-6 mb-2">{t("earlyWorkTitle")}</h3>
            <p className="body-6 mb-6 text-muted-foreground">{t("earlyWorkDescription")}</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {earlyWork.map((project, index) => {
              const content = project[language]
              return (
                <Reveal key={project.id} delayMs={Math.min(index * 50, 200)}>
                  <a
                    href={project.links.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card glass-card block overflow-hidden rounded-xl"
                  >
                    <ProjectVisual
                      title={content.title}
                      tagline={content.tagline}
                      accent={project.accent}
                      technologies={project.technologies}
                    />
                    <div className="p-4">
                      <p className="title-3">{content.title}</p>
                      <p className="caption-4 mt-1 text-muted-foreground">{content.tagline}</p>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
