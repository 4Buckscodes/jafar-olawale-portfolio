import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { WorkRail } from '@/components/WorkRail';
import { Lines } from '@/components/Reveal';
import { Contact } from '@/components/Contact';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Ventures, experiments and ideas at different stages, by Jafar Olawale.',
  alternates: { canonical: '/work' },
};

export default function WorkIndex() {
  return (
    <>
      <Nav />
      <main id="main">
        <header className="wrap pb-10 pt-[calc(72px+clamp(48px,9vh,110px))]">
          <p className="label mb-6 text-brass-deep">
            Index · {String(projects.length).padStart(2, '0')} projects
          </p>
          <Lines as="h1" animateOnMount className="display h-hero" lines={['Curiosity,', <em key="e">made tangible.</em>]} />
        </header>
        <WorkRail />
      </main>
      <Contact />
    </>
  );
}
