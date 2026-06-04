import { Link, useRouterState } from "@tanstack/react-router";
import { Home, TrendingUp, Bookmark, User, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/trending", label: "Trending", icon: TrendingUp },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] px-4 pb-3"
      aria-label="Primary"
    >
      <div className="relative">
        {/* Floating scan button */}
        <Link
          to="/scan"
          aria-label="Image search"
          className={cn(
            "absolute left-1/2 -top-7 z-10 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-soft ring-4 ring-cream transition-transform active:scale-95",
            pathname === "/scan" && "ring-brand/30",
          )}
        >
          <Camera className="h-7 w-7" strokeWidth={2.2} />
        </Link>

        <div className="grid grid-cols-5 items-center rounded-full border border-border bg-card px-2 py-2 shadow-soft">
          {items.slice(0, 2).map((it) => (
            <NavItem key={it.to} {...it} active={pathname === it.to} />
          ))}
          <span aria-hidden className="h-12" />
          {items.slice(2).map((it) => (
            <NavItem key={it.to} {...it} active={pathname === it.to} />
          ))}
        </div>
      </div>
    </nav>
  );
}

function NavItem({
  to,
  label,
  icon: Icon,
  active,
}: {
  to: string;
  label: string;
  icon: typeof Home;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-full py-1.5 text-[10px] font-medium transition-colors",
        active ? "text-brand" : "text-navy/60 hover:text-navy",
      )}
    >
      <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
      <span>{label}</span>
    </Link>
  );
}
