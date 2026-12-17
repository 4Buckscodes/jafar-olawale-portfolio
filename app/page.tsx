import { Nav } from '@/components/Nav';
import { Masthead } from '@/components/Masthead';
import { Statement } from '@/components/Statement';
import { Index } from '@/components/Index';
import { Now } from '@/components/Now';
import { Approach } from '@/components/Approach';
import { Contact } from '@/components/Contact';
import { IntroProvider } from '@/components/Intro';

export default function Home() {
  return (
    <IntroProvider>
      <Nav />
      <main id="main">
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


