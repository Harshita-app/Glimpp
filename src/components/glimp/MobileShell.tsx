import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BottomNav } from "./BottomNav";

interface MobileShellProps {
  children: ReactNode;
  withNav?: boolean;
  className?: string;
}

export function MobileShell({ children, withNav = true, className }: MobileShellProps) {
  return (
    <div className="min-h-screen w-full bg-cream">
      <div className="relative mx-auto flex min-h-screen w-full max-w-[480px] flex-col">
        <div className={cn("flex-1", withNav && "pb-32", className)}>{children}</div>
        {withNav && <BottomNav />}
      </div>
    </div>
  );
}
