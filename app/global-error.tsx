'use client';

// Replaces the root layout when it fails, so it renders its own document and
// cannot rely on globals.css or the layout's fonts.
export default function GlobalError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          boxSizing: 'border-box',
          margin: 0,
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          padding: '48px 20px',
          backgroundColor: '#09090B',
          color: '#F4F4F5',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        }}
      >
        <title>Error | H3X Oinam</title>
        <main
          role="alert"
          aria-labelledby="global-error-heading"
          style={{
            boxSizing: 'border-box',
            width: '100%',
            maxWidth: '52ch',
            margin: '0 auto',
            border: '1px solid #27272A',
            backgroundColor: '#111113',
            padding: '28px',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'ui-monospace, monospace',
              fontSize: '12px',
              letterSpacing: '0.08em',
              color: '#A6B8A0',
            }}
          >
            {'// SYSTEM FAULT'}
          </p>
          <h1
            id="global-error-heading"
            style={{
              margin: '12px 0 0',
              fontFamily: 'Georgia, serif',
              fontWeight: 400,
              fontSize: '40px',
              lineHeight: 1.1,
            }}
          >
            The workspace failed to load.
          </h1>
          <p
            style={{
              margin: '16px 0 0',
              fontSize: '15px',
              lineHeight: 1.65,
              color: '#D4D4D8',
            }}
          >
            Try loading it again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: '24px',
              minHeight: '44px',
              padding: '0 16px',
              border: '1px solid #A6B8A0',
              background: 'transparent',
              color: '#A6B8A0',
              fontFamily: 'ui-monospace, monospace',
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
