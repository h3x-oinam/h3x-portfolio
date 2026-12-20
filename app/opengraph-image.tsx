import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/lib/site-config';

export const alt = `${SITE_CONFIG.name} | ${SITE_CONFIG.descriptor}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0B0B0D',
        color: '#F0F0F0',
        padding: '72px 84px',
        fontFamily: 'monospace',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <svg
          aria-hidden="true"
          width="36"
          height="36"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path
            d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
            stroke="#A3AF9B"
            strokeOpacity="0.5"
            strokeWidth="1.25"
          />
          <path
            d="M16 4L14 15.5M26.5 10L14 15.5M26.5 22L19.5 17.5M16 28L19.5 17.5M5.5 22L14 15.5M5.5 10L19.5 17.5M14 15.5L19.5 17.5"
            stroke="#A3AF9B"
            strokeWidth="1.15"
          />
          <circle cx="16" cy="4" r="2" fill="#A3AF9B" />
          <circle cx="26.5" cy="10" r="1.8" fill="#A3AF9B" />
          <circle cx="26.5" cy="22" r="1.8" fill="#A3AF9B" />
          <circle cx="16" cy="28" r="2" fill="#A3AF9B" />
          <circle cx="5.5" cy="22" r="1.8" fill="#A3AF9B" />
          <circle cx="5.5" cy="10" r="1.8" fill="#A3AF9B" />
          <circle cx="14" cy="15.5" r="2.3" fill="#F0F0F0" />
          <circle cx="19.5" cy="17.5" r="1.9" fill="#A3AF9B" />
        </svg>
        <span
          style={{
            fontSize: '20px',
            color: '#9898A0',
            letterSpacing: '0.08em',
          }}
        >
          {SITE_CONFIG.workspacePath}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            fontSize: '64px',
            fontFamily: 'monospace',
            color: '#F0F0F0',
            lineHeight: 1.05,
          }}
        >
          {SITE_CONFIG.name}
        </div>
        <div
          style={{
            fontSize: '20px',
            color: '#A3AF9B',
            letterSpacing: '0.14em',
          }}
        >
          {SITE_CONFIG.descriptor}
        </div>
        <div
          style={{
            fontSize: '24px',
            fontFamily: 'sans-serif',
            color: '#C4C4C8',
            maxWidth: '780px',
            lineHeight: 1.5,
          }}
        >
          {SITE_CONFIG.bio}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #262629',
          paddingTop: '24px',
          fontSize: '18px',
          color: '#9898A0',
        }}
      >
        <span>{SITE_CONFIG.manifesto.lines.join(' ')}</span>
        <span style={{ color: '#A3AF9B' }}>{SITE_CONFIG.eofMarker}</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
