/** Monogram: two interlocking Vs. Keep in step with src/app/icon.svg. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0f1626" />
      <path d="M5.5 9.5 12 23l6.5-13.5" stroke="#eef2f9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.500 9.500 20 23l6.5-13.5" stroke="#4cc9f0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
