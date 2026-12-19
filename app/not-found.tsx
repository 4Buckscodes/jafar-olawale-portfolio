import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="wrap flex min-h-[100svh] flex-col justify-center pt-[72px]">
        <div className="glass max-w-xl p-8 sm:p-10">
          <p className="label mb-6 text-brass-deep">404</p>
          <h1 className="display h-hero">
            Nothing <em>here.</em>
          </h1>
          <Link href="/" className="btn btn-solid mt-12 self-start label">
            Back home
          </Link>
        </div>
      </main>
    </>
  );
}
