export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Dashti Technologies"
      className="brand-mark"
    >
      <rect width="64" height="64" rx="18" fill="#D9FF66" />
      <path
        d="M22 17v30"
        fill="none"
        stroke="#08090A"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M29 17h3.5C43.5 17 50 22.8 50 32s-6.5 15-17.5 15H29"
        fill="none"
        stroke="#08090A"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="38.5" cy="32" r="3.6" fill="#D9FF66" />
    </svg>
  );
}
