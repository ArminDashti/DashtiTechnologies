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
        d="M17 15h14.5C41.8 15 49 21.4 49 32s-7.2 17-17.5 17H17V15Zm9 8.2v17.6h5.1c5.3 0 8.4-3.1 8.4-8.8s-3.1-8.8-8.4-8.8H26Z"
        fill="#08090A"
      />
      <circle cx="47" cy="17" r="4" fill="#08090A" />
    </svg>
  );
}
