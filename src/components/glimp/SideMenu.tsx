import { Link } from "@tanstack/react-router";
import { Menu, Home, Bookmark, Info, HelpCircle, ShieldCheck, LogOut, X } from "lucide-react";
import { useState } from "react";
import { Logo, Wordmark } from "./Logo";
import { cn } from "@/lib/utils";

const items = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/saved", label: "Saved Shops", icon: Bookmark },
  { to: "/about", label: "About", icon: Info },
  { to: "/faq", label: "FAQ", icon: HelpCircle },
  { to: "/security", label: "Security", icon: ShieldCheck },
] as const;

export function MenuButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full bg-card text-navy shadow-soft",
          className,
        )}
      >
        <Menu className="h-5 w-5" />
      </button>
      {open && <SideMenu onClose={() => setOpen(false)} />}
    </>
  );
}

function SideMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-navy/40 backdrop-blur-sm animate-in fade-in"
      />
      <aside className="absolute inset-y-0 left-0 flex w-[82%] max-w-[340px] flex-col bg-cream p-6 shadow-soft animate-in slide-in-from-left">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <Wordmark className="text-2xl" />
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-navy/70 hover:bg-navy/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          {items.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-navy hover:bg-navy/5"
            >
              <Icon className="h-5 w-5 text-brand" />
              <span className="text-base font-medium">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-navy/80 hover:bg-navy/5"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-base font-medium">Logout</span>
          </Link>
          <p className="mt-4 px-4 text-xs text-navy/50">Glimp · v1.0</p>
        </div>
      </aside>
    </div>
  );
}
