type OpticalMarkProps = {
  className?: string;
  title?: string;
};

export function OpticalMark({
  className,
  title = "Second Sight Technologies",
}: OpticalMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      role="img"
      aria-label={title}
      fill="none"
    >
      <rect width="48" height="48" fill="currentColor" />
      <circle cx="24" cy="24" r="11.5" stroke="var(--color-paper)" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="4" stroke="var(--color-paper)" strokeWidth="1" />
      <path d="M24 5v10M24 33v10M5 24h10M33 24h10" stroke="var(--color-paper)" strokeWidth="1.5" />
      <path d="M24 1v3M24 44v3M1 24h3M44 24h3" stroke="var(--color-paper)" strokeWidth="1" />
    </svg>
  );
}
