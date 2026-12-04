import { featuredProducts, type Product, type ProductLinks } from "@/lib/products"
import { salesforceCases, type SalesforceCase } from "@/lib/salesforce-cases"
import type { Language } from "@/lib/translations"

export type WorkKind = "product" | "salesforce"

export type HeroCard = {
  id: string
  slug: string
  kind: WorkKind
  accent: string
  screenshot?: string
  href: string
  technologies: string[]
  title: string
  tagline: string
  status: string
}

export type CaseStudyCopy = {
  title: string
  tagline?: string
  client?: string
  badge: string
  problem: string
  approach: string
  approachItems?: string[]
  designDecisions: string
  decisionItems?: string[]
  outcome: string
}

export type CaseStudyTodo = {
  en: string
  es: string
}

export type CaseStudy = {
  slug: string
  kind: WorkKind
  sourceId: string
  accent: string
  screenshot?: string
  technologies: string[]
  links: ProductLinks
  homeAnchor: string
  todos: CaseStudyTodo[]
  en: CaseStudyCopy
  es: CaseStudyCopy
}

const productById = new Map(featuredProducts.map((product) => [product.id, product]))

function requireProduct(id: string): Product {
  const product = productById.get(id)
  if (!product) throw new Error(`Unknown featured product: ${id}`)
  return product
}

function requireSalesforceCase(id: string): SalesforceCase {
  const item = salesforceCases.find((entry) => entry.id === id)
  if (!item) throw new Error(`Unknown Salesforce case: ${id}`)
  return item
}

const zarix = requireProduct("zarix")
const matilda = requireProduct("matilda-pos")
const beproplayer = requireProduct("beproplayer")
const contentBot = requireProduct("salesforce-content-bot")
const agentforce = requireSalesforceCase("agentforce-multi-agent")
const zarixThesisEn = zarix.en.features.find((item) => item.toLowerCase().includes("thesis")) ?? zarix.en.status
const zarixThesisEs = zarix.es.features.find((item) => item.toLowerCase().includes("tesis")) ?? zarix.es.status

export const caseStudies: CaseStudy[] = [
  {
    slug: "agentforce-orchestrator",
    kind: "salesforce",
    sourceId: agentforce.id,
    accent: "#00a1e0",
    technologies: agentforce.stack,
    links: {},
    homeAnchor: "salesforce-cases",
    todos: [],
    en: {
      title: agentforce.en.title,
      tagline: agentforce.en.client,
      client: agentforce.en.client,
      badge: agentforce.en.badge,
      problem: agentforce.en.problem,
      approach: agentforce.en.approach,
      designDecisions: agentforce.en.designDecisions,
      outcome: agentforce.en.outcome,
    },
    es: {
      title: agentforce.es.title,
      tagline: agentforce.es.client,
      client: agentforce.es.client,
      badge: agentforce.es.badge,
      problem: agentforce.es.problem,
      approach: agentforce.es.approach,
      designDecisions: agentforce.es.designDecisions,
      outcome: agentforce.es.outcome,
    },
  },
  {
    slug: "zarix",
    kind: "product",
    sourceId: zarix.id,
    accent: zarix.accent,
    screenshot: zarix.screenshot,
    technologies: zarix.technologies,
    links: zarix.links,
    homeAnchor: "product-zarix",
    todos: [
      {
        en: "No separate problem statement exists in the repo — the product description is used as-is.",
        es: "No hay un planteo de problema aparte en el repo — se usa la descripción del producto tal cual.",
      },
      {
        en: "No dedicated design-decisions writeup — shipped features are listed as the closest existing source.",
        es: "No hay un writeup aparte de decisiones de diseño — las features shipped son la fuente más cercana que ya existe.",
      },
    ],
    en: {
      title: zarix.en.title,
      tagline: zarix.en.tagline,
      badge: zarix.en.status,
      problem: zarix.en.description,
      approach: "Stack and shipped surface, from the existing product entry:",
      approachItems: zarix.en.features,
      designDecisions: "",
      outcome: `${zarix.en.status}. ${zarixThesisEn}`,
    },
    es: {
      title: zarix.es.title,
      tagline: zarix.es.tagline,
      badge: zarix.es.status,
      problem: zarix.es.description,
      approach: "Stack y superficie shipped, tomados de la ficha de producto que ya existe:",
      approachItems: zarix.es.features,
      designDecisions: "",
      outcome: `${zarix.es.status}. ${zarixThesisEs}`,
    },
  },
  {
    slug: "matilda-pos",
    kind: "product",
    sourceId: matilda.id,
    accent: matilda.accent,
    screenshot: matilda.screenshot,
    technologies: matilda.technologies,
    links: matilda.links,
    homeAnchor: "product-matilda-pos",
    todos: [
      {
        en: "No screenshot in this repo yet — the poster is generated from title, tagline and stack.",
        es: "Todavía no hay screenshot en este repo — el poster se genera con título, tagline y stack.",
      },
      {
        en: "No separate problem / design-decisions writeup — description and features are used as-is. No public live URL (intentional).",
        es: "No hay writeup aparte de problema / decisiones — se usan descripción y features tal cual. No hay URL pública (intencional).",
      },
    ],
    en: {
      title: matilda.en.title,
      tagline: matilda.en.tagline,
      badge: matilda.en.status,
      problem: matilda.en.description,
      approach: "Stack and shipped surface, from the existing product entry:",
      approachItems: matilda.en.features,
      designDecisions: "",
      outcome: matilda.en.status,
    },
    es: {
      title: matilda.es.title,
      tagline: matilda.es.tagline,
      badge: matilda.es.status,
      problem: matilda.es.description,
      approach: "Stack y superficie shipped, tomados de la ficha de producto que ya existe:",
      approachItems: matilda.es.features,
      designDecisions: "",
      outcome: matilda.es.status,
    },
  },
]

const HERO_ITEMS: Array<{
  id: string
  slug: string
  kind: WorkKind
  accent: string
  screenshot?: string
  technologies: string[]
  href: string
  title: { en: string; es: string }
  tagline: { en: string; es: string }
  status: { en: string; es: string }
}> = [
  {
    id: agentforce.id,
    slug: "agentforce-orchestrator",
    kind: "salesforce",
    accent: "#00a1e0",
    technologies: agentforce.stack,
    href: "/work/agentforce-orchestrator",
    title: { en: agentforce.en.title, es: agentforce.es.title },
    tagline: { en: agentforce.en.client, es: agentforce.es.client },
    status: { en: agentforce.en.badge, es: agentforce.es.badge },
  },
  {
    id: contentBot.id,
    slug: contentBot.id,
    kind: "product",
    accent: contentBot.accent,
    screenshot: contentBot.screenshot,
    technologies: contentBot.technologies,
    href: "/#product-salesforce-content-bot",
    title: { en: contentBot.en.title, es: contentBot.es.title },
    tagline: { en: contentBot.en.tagline, es: contentBot.es.tagline },
    status: { en: contentBot.en.status, es: contentBot.es.status },
  },
  {
    id: zarix.id,
    slug: "zarix",
    kind: "product",
    accent: zarix.accent,
    screenshot: zarix.screenshot,
    technologies: zarix.technologies,
    href: "/work/zarix",
    title: { en: zarix.en.title, es: zarix.es.title },
    tagline: { en: zarix.en.tagline, es: zarix.es.tagline },
    status: { en: zarix.en.status, es: zarix.es.status },
  },
  {
    id: matilda.id,
    slug: "matilda-pos",
    kind: "product",
    accent: matilda.accent,
    screenshot: matilda.screenshot,
    technologies: matilda.technologies,
    href: "/work/matilda-pos",
    title: { en: matilda.en.title, es: matilda.es.title },
    tagline: { en: matilda.en.tagline, es: matilda.es.tagline },
    status: { en: matilda.en.status, es: matilda.es.status },
  },
  {
    id: beproplayer.id,
    slug: beproplayer.id,
    kind: "product",
    accent: beproplayer.accent,
    screenshot: beproplayer.screenshot,
    technologies: beproplayer.technologies,
    href: "/#product-beproplayer",
    title: { en: beproplayer.en.title, es: beproplayer.es.title },
    tagline: { en: beproplayer.en.tagline, es: beproplayer.es.tagline },
    status: { en: beproplayer.en.status, es: beproplayer.es.status },
  },
]

export function getHeroCards(language: Language): HeroCard[] {
  return HERO_ITEMS.map((item) => ({
    id: item.id,
    slug: item.slug,
    kind: item.kind,
    accent: item.accent,
    screenshot: item.screenshot,
    technologies: item.technologies,
    href: item.href,
    title: item.title[language],
    tagline: item.tagline[language],
    status: item.status[language],
  }))
}

export function getCaseStudies(): CaseStudy[] {
  return caseStudies
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug)
}

export function caseStudySlugForProduct(id: string): string | undefined {
  return caseStudies.find((item) => item.kind === "product" && item.sourceId === id)?.slug
}

export function caseStudySlugForSalesforce(id: string): string | undefined {
  return caseStudies.find((item) => item.kind === "salesforce" && item.sourceId === id)?.slug
}
