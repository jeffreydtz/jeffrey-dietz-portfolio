import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LINKEDIN_URL } from '@/lib/links'
import Providers from '@/components/providers'
import './globals.css'

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#000000',
  colorScheme: 'dark',
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jeffreydietz.dev').replace(/\/$/, '')
const siteName = 'Jeffrey Dietz | Salesforce & AI Developer'
const defaultDescription =
  'Salesforce & AI developer at Accenture. Agentforce orchestrators in production (≈91% accuracy after scripting-mode migration), Apex, LWC, COBOL and Jira integrations. Builder of Zarix, Matilda POS, BeProPlayer and a ~30-agent Grok Bot fleet. C1 English. Remote from Argentina.'
const defaultKeywords =
  'Salesforce Developer, Agentforce, Agentforce Orchestrator, Apex, Lightning Web Components, LWC, Azure DevOps, Salesforce Integration, COBOL, Prompt Builder, AI Engineer, Grok Bot, Zarix, Matilda POS, BeProPlayer, Colonos 3D, Next.js Developer, Argentina Salesforce Developer, Remote Salesforce Developer'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  authors: [{ name: 'Jeffrey Dietz', url: LINKEDIN_URL }],
  creator: 'Jeffrey Dietz',
  publisher: 'Jeffrey Dietz',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_ES'],
    url: siteUrl,
    siteName: siteName,
    title: siteName,
    description: defaultDescription,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jeffrey Dietz - Salesforce & AI Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: defaultDescription,
    creator: '@jeffreydietz',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  category: 'Technology',
  classification: 'Professional Portfolio',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // JSON-LD Structured Data for Person/Professional
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jeffrey Dietz',
    jobTitle: 'Salesforce & AI Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Accenture',
      url: 'https://www.accenture.com',
    },
    alumniOf: [
      {
        '@type': 'Organization',
        name: 'Universidad Abierta Interamericana',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'AR',
        },
      },
      {
        '@type': 'Organization',
        name: 'Universidad Austral',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'AR',
        },
      },
    ],
    email: 'jeffreydietz33@gmail.com',
    url: siteUrl,
    sameAs: [
      LINKEDIN_URL,
      'https://github.com/jeffreydtz',
    ],
    knowsAbout: [
      'Salesforce',
      'Agentforce',
      'Salesforce AI',
      'AI Agents',
      'Grok Bot',
      'Azure DevOps',
      'Claude API',
      'Computer Vision',
      'Apex',
      'Lightning Web Components',
      'Salesforce Integration',
      'REST API',
      'SOQL',
      'Batch Apex',
      'Salesforce Automation',
      'CRM Development',
      'Enterprise Solutions',
      'Python',
      'JavaScript',
      'React',
      'Next.js',
    ],
    knowsLanguage: [
      {
        '@type': 'Language',
        name: 'Spanish',
        identifier: 'es',
      },
      {
        '@type': 'Language',
        name: 'English',
        identifier: 'en',
      },
      {
        '@type': 'Language',
        name: 'French',
        identifier: 'fr',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'AR',
      addressLocality: 'Argentina',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Language Proficiency',
        recognizedBy: {
          '@type': 'Organization',
          name: 'goFLUENT',
        },
        name: 'C1 English Certification (CEFR C1.1)',
        dateCreated: '2025-09-01',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Language Proficiency',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Cambridge Assessment English',
        },
        name: 'Cambridge First Certificate (FCE) - B2 English',
        dateCreated: '2018-01-01',
      },
    ],
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    description: defaultDescription,
    url: siteUrl,
    author: {
      '@type': 'Person',
      name: 'Jeffrey Dietz',
    },
    inLanguage: ['en', 'es'],
  }

  const professionalProfileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: siteName,
    description: defaultDescription,
    url: siteUrl,
    mainEntity: {
      '@type': 'Person',
      name: 'Jeffrey Dietz',
      jobTitle: 'Salesforce & AI Developer',
      worksFor: {
        '@type': 'Organization',
        name: 'Accenture',
      },
      hasOccupation: {
        '@type': 'Occupation',
        occupationLocation: {
          '@type': 'Country',
          name: 'Argentina',
        },
        skills: [
          'Salesforce Development',
          'Agentforce',
          'AI Agents',
          'Grok Bot',
          'Azure DevOps',
          'Claude API',
          'Apex Programming',
          'Lightning Web Components',
          'Salesforce Integration',
          'REST API',
          'SOQL',
          'Batch Apex',
          'Salesforce Automation',
          'CRM Development',
          'Enterprise Solutions',
          'Python',
          'JavaScript',
          'React',
          'Next.js',
        ],
      },
    },
  }

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="canonical" href={siteUrl} />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalProfileJsonLd) }}
        />
      </head>
      <body className={`${geistSans.className} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
