import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Masthead } from '@/components/Masthead';
import { Statement } from '@/components/Statement';
import { Index } from '@/components/Index';
import { Now } from '@/components/Now';
import { Approach } from '@/components/Approach';
import { Contact } from '@/components/Contact';
import { IntroProvider } from '@/components/Intro';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <IntroProvider>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Masthead />
        <Statement />
        <Index />
        <Now />
        <Approach />
        <Contact />
      </main>
    </IntroProvider>
  );
}


