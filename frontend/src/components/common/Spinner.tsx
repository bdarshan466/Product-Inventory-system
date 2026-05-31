interface SpinnerIconProps {
  className?: string;
}

export function SpinnerIcon({ className = 'h-4 w-4 animate-spin' }: SpinnerIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

interface SpinnerProps {
  size?: 'sm' | 'md';
  centered?: boolean;
}

export default function Spinner({ size = 'md', centered = false }: SpinnerProps) {
  const sizeClass = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const wrapperClass = centered
    ? 'flex justify-center py-12'
    : 'inline-flex';

  return (
    <span className={wrapperClass} role="status" aria-label="Loading">
      <SpinnerIcon className={`${sizeClass} animate-spin text-indigo-600`} />
    </span>
  );
}
