import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jafar Olawale — Business, Property & Technology',
  description: 'Jafar Olawale works across business, property and technology, turning curious ideas into useful ventures, products and experiences.',
  openGraph: {
    title: 'Jafar Olawale — Business × Property × Technology',
    description: 'Independent thinker, builder and operator based in Lagos, Nigeria.',
    siteName: 'Jafar Olawale',
    type: 'website',
  },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jafar Olawale',
  description: 'I work across business, property and technology, turning curious ideas into useful ventures, products and experiences.',
  sameAs: [
    'https://github.com/4Buckscodes',
    'https://www.linkedin.com/in/jafar-olawale?originalSubdomain=ng',
    'https://www.facebook.com/jf.olawale/',
    'https://www.instagram.com/jafar_olawale/',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
