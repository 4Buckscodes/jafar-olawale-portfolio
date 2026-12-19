'use client';

import Link from 'next/link';
import { Nav } from '@/components/Nav';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="wrap flex min-h-[100svh] flex-col justify-center pt-[72px]">
        <div className="glass max-w-xl p-8 sm:p-10">
          <p className="label mb-6 text-brass-deep">Something went wrong</p>
          <h1 className="display h-section">
            This page <em>stumbled.</em>
          </h1>
          <p className="mt-5 text-mute">Something unexpected happened. Try again, or head back to the start.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={reset} className="btn btn-solid label">
              Try again
            </button>
            <Link href="/" className="btn label">
              Back home
            </Link>
          </div>
          {error.digest ? <p className="label mt-6 opacity-50">Reference: {error.digest}</p> : null}
        </div>
      </main>
    </>
  );
}
