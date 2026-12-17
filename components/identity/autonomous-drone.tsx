'use client';

interface AutonomousDroneProps {
  compact?: boolean;
}

export function AutonomousDrone({ compact = false }: AutonomousDroneProps) {
  return (
    <svg
      viewBox="0 0 24 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={compact ? 14 : 18}
      height={compact ? 8 : 11}
      aria-hidden="true"
      className="block overflow-visible"
    >
      {/* Outrigger horizontal struts */}
      <path
        d="M3 7H7.6M16.4 7H21"
        stroke="#A1A1AA"
        strokeWidth="0.95"
        strokeLinecap="square"
      />
      {/* Abstract micro-thruster side fins */}
      <path
        d="M1.2 4.8H5.4M18.6 4.8H22.8"
        stroke="#A6B8A0"
        strokeWidth="1"
        strokeLinecap="square"
      />
      {/* Compact symmetrical geometric AI chassis */}
      <path
        d="M7.6 6.8L12 4.1L16.4 6.8L14.9 9.7H9.1L7.6 6.8Z"
        fill="#111113"
        stroke="#A6B8A0"
        strokeWidth="1"
        strokeLinejoin="miter"
      />
      {/* Miniature central optical core */}
      <circle cx="12" cy="7" r="0.9" fill="#F4F4F5" />
    </svg>
  );
}
