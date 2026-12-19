import type { Metadata, Viewport } from 'next';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/next';
import { projects, site } from '@/data/projects';
// Self-hosted fonts (latin subset) via Fontsource: no build-time request to
// Google Fonts, so `next build` works in network-restricted environments.
import '@fontsource/archivo/latin-400.css';
import '@fontsource/archivo/latin-500.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s · Jafar Olawale' },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.name,
  category: 'Business & Technology',
  keywords: site.keywords,
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: '/',
    siteName: site.name,
    locale: 'en_NG',
    type: 'website',
    images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'Portrait of Jafar Olawale' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/img/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#f2efe8',
  width: 'device-width',
  initialScale: 1,
};

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: site.fullName,
      familyName: site.surname,
      url: site.url,
      email: `mailto:${site.email}`,
      image: `${site.url}/img/jafar.webp`,
      jobTitle: site.role,
      description: site.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Lagos' },
      knowsAbout: site.knowsAbout,
      sameAs: site.socials.map((s) => s.href),
      mainEntityOfPage: `${site.url}/#webpage`,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: site.url,
      name: site.name,
      alternateName: 'Jafar Olawale Portfolio',
      description: site.description,
      inLanguage: 'en-NG',
      publisher: { '@id': personId },
      copyrightHolder: { '@id': personId },
      copyrightYear: new Date().getFullYear(),
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#webpage`,
      url: site.url,
      name: site.title,
      description: site.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      mainEntity: { '@id': personId },
      inLanguage: 'en-NG',
    },
    {
      '@type': 'ItemList',
      '@id': `${site.url}/#work`,
      name: 'Selected work by Jafar Olawale',
      numberOfItems: projects.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${site.url}/work/${p.slug}`,
        name: p.name,
        description: p.summary,
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt for Jafar Olawale" />
        <noscript>
          {/* Without JS the intro cannot be dismissed and Framer Motion's
              server-rendered initial states never animate in, so hide the intro
              and show the final state of every reveal. */}
          <style>{`
            .jo-intro { display: none !important; }
            #main [style*="opacity:0"] { opacity: 1 !important; }
            #main [style*="translateY"], #main [style*="scaleX(0)"] { transform: none !important; }
            #main [style*="clip-path"] { clip-path: none !important; }
            #main .ghost-num { opacity: 0.08 !important; }
          `}</style>
        </noscript>
      </head>
      <body>
        <div className="site-ambient" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Analytics />
      </body>
    </html>
  );
}
