'use client';

/**
 * Last-resort boundary: the root layout itself failed, so global CSS may not be
 * present. Keep this self-contained with inline styles.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#f2efe8', color: '#14120e', fontFamily: 'system-ui, sans-serif' }}>
        <main
          style={{
            display: 'flex',
            minHeight: '100svh',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            style={{
              maxWidth: '35rem',
              background: '#fffdf8',
              border: '1px solid rgba(20, 18, 14, 0.12)',
              borderRadius: '20px',
              padding: '32px',
            }}
          >
            <p
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#7c5627',
                margin: '0 0 20px',
              }}
            >
              Something went wrong
            </p>
            <h1 style={{ fontFamily: "'Times New Roman', serif", fontSize: '2.4rem', lineHeight: 1.1, margin: 0 }}>
              The site hit a snag.
            </h1>
            <p style={{ color: '#59544a', lineHeight: 1.7, margin: '16px 0 0' }}>
              Sorry about that. You can retry, or go back to the homepage.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={reset}
                style={{
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: '1px solid #14120e',
                  background: '#14120e',
                  color: '#f2efe8',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Try again
              </button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-error can render with a broken root layout/router; a plain anchor is intentional. */}
              <a
                href="/"
                style={{
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: '1px solid rgba(20, 18, 14, 0.2)',
                  color: '#14120e',
                  textDecoration: 'none',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Back home
              </a>
            </div>
            {error.digest ? (
              <p style={{ fontSize: '0.72rem', opacity: 0.6, marginTop: '20px' }}>Reference: {error.digest}</p>
            ) : null}
          </div>
        </main>
      </body>
    </html>
  );
}
