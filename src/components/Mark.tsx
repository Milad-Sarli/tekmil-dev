export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" rx="7" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 11h16M16 11v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
      <circle cx="23.5" cy="23.5" r="1.6" fill="#4FBF9A" />
    </svg>
  );
}
