import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 96, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={cn("text-navy", className)}
      aria-label="Glimp logo"
    >
      <circle cx="48" cy="48" r="44" fill="currentColor" />
      <circle cx="48" cy="48" r="26" fill="var(--color-cream)" />
      <circle cx="48" cy="48" r="14" fill="currentColor" />
      <circle cx="58" cy="38" r="5" fill="var(--color-cream)" />
      <path
        d="M72 14 L86 8 L80 22"
        stroke="var(--color-brand)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-3xl font-semibold tracking-tight text-navy",
        className,
      )}
    >
      Glimp
    </span>
  );
}
