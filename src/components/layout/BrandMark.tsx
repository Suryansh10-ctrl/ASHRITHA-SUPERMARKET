interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="36" height="36" rx="8" fill="#FFBF38" />
      <path
        d="M18 28C18 28 9.5 22.8 9.5 14.5C9.5 10.6 13 8 18 8C23 8 26.5 10.6 26.5 14.5C26.5 22.8 18 28 18 28Z"
        fill="#14583F"
      />
      <path
        d="M18 11.5V24.5"
        stroke="#FFFAEF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M18 17L14 14.2M18 20.5L22 17.5"
        stroke="#FFFAEF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
