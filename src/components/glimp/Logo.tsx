import { cn } from "@/lib/utils";
import logoAsset from "@/assets/glimp-logo.png.asset.json";

interface LogoProps {
  size?: number;
  className?: string;
  rounded?: boolean;
}

export function Logo({ size = 96, className, rounded = true }: LogoProps) {
  return (
    <img
      src={logoAsset.url}
      alt="Glimp logo"
      width={size}
      height={size}
      className={cn(rounded && "rounded-3xl", "object-contain", className)}
      style={{ width: size, height: size }}
    />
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
