import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { WorkRail } from '@/components/WorkRail';
import { Lines } from '@/components/Reveal';
import { Contact } from '@/components/Contact';
import { projects, site } from '@/data/projects';

const description = `Ventures, experiments and ideas at different stages by Jafar Olawale — ${projects
  .map((p) => p.name)
  .join(', ')}.`;

const title = 'Work — Ventures, experiments and ideas';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Jafar Olawale work', 'Jafar Olawale projects', ...site.keywords],
  authors: [{ name: site.fullName, url: site.url }],
  alternates: { canonical: '/work' },
  openGraph: {
    title: `${title} · Jafar Olawale`,
    description,
    url: '/work',
    siteName: site.name,
    locale: 'en_NG',
    type: 'website',
    images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'Portrait of Jafar Olawale' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} · Jafar Olawale`,
    description,
    images: ['/img/og.jpg'],
  },
};

const workJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${site.url}/work/#webpage`,
      url: `${site.url}/work`,
      name: `${title} · Jafar Olawale`,
      description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#person` },
      inLanguage: 'en-NG',
    },
    {
      '@type': 'ItemList',
      '@id': `${site.url}/work/#list`,
      name: 'Work by Jafar Olawale',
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
    {
      '@type': 'BreadcrumbList',
      '@id': `${site.url}/work/#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Jafar Olawale', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${site.url}/work` },
      ],
    },
  ],
};

export default function WorkIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }} />
      <Nav />
      <main id="main" tabIndex={-1}>
        <header className="wrap pb-10 pt-[calc(72px+clamp(48px,9vh,110px))]">
          <p className="glass-chip label mb-6 text-brass-deep">
            Index · {String(projects.length).padStart(2, '0')} projects
          </p>
          <Lines
            as="h1"
            animateOnMount
            className="display h-hero"
            lines={['Curiosity,', <em key="e">made tangible.</em>]}
          />
        </header>
        <WorkRail />
      </main>
      <Contact />
    </>
  );
}
