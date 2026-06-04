import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { ChevronRight, User2, Bookmark, History, Settings } from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

const sections: { icon: typeof User2; label: string; desc: string; to?: string }[] = [
  { icon: User2, label: "Account Information", desc: "Name, phone, email" },
  { icon: Bookmark, label: "Saved Shops", desc: "12 shops", to: "/saved" },
  { icon: History, label: "Search History", desc: "Recent image searches" },
  { icon: Settings, label: "Settings", desc: "Notifications, privacy" },
];

function Profile() {
  return (
    <MobileShell>
      <PageHeader menu />

      <div className="flex flex-col items-center px-5">
        <div className="relative">
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-brand to-navy ring-4 ring-cream" />
          <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-4 border-cream bg-brand" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold text-navy">Aarav Sharma</h1>
        <p className="text-sm text-navy/55">+91 · 98xxxxxx21</p>

        <ul className="mt-8 w-full flex-col gap-2">
          {sections.map(({ icon: Icon, label, desc, to }) => {
            const Inner = (
              <>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{label}</p>
                  <p className="text-xs text-navy/55">{desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-navy/40" />
              </>
            );
            return (
              <li key={label} className="mb-2 last:mb-0">
                {to ? (
                  <Link to={to as "/saved"} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
                    {Inner}
                  </Link>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">{Inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </MobileShell>
  );
}
