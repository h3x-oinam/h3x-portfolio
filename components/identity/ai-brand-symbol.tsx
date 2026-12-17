interface AiBrandSymbolProps {
  className?: string;
}

export function AiBrandSymbol({ className = 'h-7 w-7' }: AiBrandSymbolProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer neural lattice edges */}
      <path
        d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
        stroke="#A6B8A0"
        strokeOpacity="0.42"
        strokeWidth="1.15"
        strokeLinejoin="miter"
      />
      {/* Internal asymmetric intelligence pathways */}
      <path
        d="M16 4L14 15.5M26.5 10L14 15.5M26.5 22L19.5 17.5M16 28L19.5 17.5M5.5 22L14 15.5M5.5 10L19.5 17.5M14 15.5L19.5 17.5"
        stroke="#A6B8A0"
        strokeOpacity="0.72"
        strokeWidth="1.1"
      />
      {/* Outer constellation nodes */}
      <circle cx="16" cy="4" r="1.85" fill="#A6B8A0" />
      <circle cx="26.5" cy="10" r="1.65" fill="#A6B8A0" />
      <circle cx="26.5" cy="22" r="1.65" fill="#A6B8A0" />
      <circle cx="16" cy="28" r="1.85" fill="#A6B8A0" />
      <circle cx="5.5" cy="22" r="1.65" fill="#A6B8A0" />
      <circle cx="5.5" cy="10" r="1.65" fill="#A6B8A0" />
      {/* Core human-machine collaboration nodes */}
      <circle cx="14" cy="15.5" r="2.15" fill="#F4F4F5" />
      <circle cx="19.5" cy="17.5" r="1.75" fill="#A6B8A0" />
    </svg>
  );
}
