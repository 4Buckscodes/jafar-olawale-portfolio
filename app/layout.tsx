import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://jafarolawale.com'),
  title: 'Jafar Olawale | Entrepreneur, Business Builder & Technology Enthusiast',
  description: 'The professional portfolio of Jafar Olawale: business, real estate, technology, digital products and ideas.',
  openGraph: {
    title: 'Jafar Olawale — Building ideas into opportunities',
    description: 'Entrepreneur. Business builder. Technology enthusiast.',
    url: 'https://jafarolawale.com',
    siteName: 'Jafar Olawale',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
