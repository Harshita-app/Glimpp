import { createFileRoute } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { ShieldCheck, Image, MapPin, Store } from "lucide-react";

export const Route = createFileRoute("/security")({
  component: Security,
});

const items = [
  { icon: ShieldCheck, title: "User Privacy", body: "Your account info is encrypted at rest and never sold. You control what's shared with shops." },
  { icon: Image, title: "Image Security", body: "Search photos are processed in memory and auto-deleted within 24 hours." },
  { icon: MapPin, title: "Location Protection", body: "We only use precise location when you tap Lead Me There. Otherwise we use a rough city-level area." },
  { icon: Store, title: "Shopkeeper Data Protection", body: "Shop catalogs and analytics are isolated per shopkeeper, with role-based access logs." },
];

function Security() {
  return (
    <MobileShell>
      <PageHeader back="/home" title="Security" />
      <div className="px-5">
        <p className="text-sm text-navy/60">How we protect everyone on Glimp.</p>

        <ul className="mt-5 flex flex-col gap-3">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-3 rounded-3xl bg-card p-4 shadow-soft">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-navy/65">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </MobileShell>
  );
}
