export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#f4f4f2" />
      <circle cx="32" cy="32" r="17" fill="none" stroke="#000" strokeWidth="5" />
      <path d="M32 22v11l7 4" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
