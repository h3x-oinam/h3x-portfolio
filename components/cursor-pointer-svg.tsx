interface CursorPointerSvgProps {
  className?: string;
}

export function CursorPointerSvg({ className }: CursorPointerSvgProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? 'h-3.5 w-3.5'}
      aria-hidden="true"
    >
      <path
        d="M3.25 2.25L12.6 7.35L8.45 8.65L6.55 12.85L3.25 2.25Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}
