import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/saved")({
  component: Saved,
});

const saved = [
  { id: "raja-textiles", name: "Raja Textiles", addr: "Lane 3, Chandni Chowk · 2.1 km", hue: 18 },
  { id: "blue-spice", name: "Blue Spice Co.", addr: "Khari Baoli market · 3.4 km", hue: 220 },
  { id: "lotus-pottery", name: "Lotus Pottery", addr: "Dilli Haat · 5.6 km", hue: 340 },
];

function Saved() {
  return (
    <MobileShell>
      <PageHeader menu title="Saved Shops" />
      <div className="px-5">
        <p className="text-sm text-navy/60">Your favorite shops, ready when you need them.</p>

        <ul className="mt-5 flex flex-col gap-4">
          {saved.map((s) => (
            <li key={s.id}>
              <Link
                to="/shop/$id"
                params={{ id: s.id }}
                className="block overflow-hidden rounded-3xl bg-card shadow-soft active:scale-[0.99]"
              >
                <div
                  className="h-32 w-full"
                  style={{
                    background: `linear-gradient(160deg, hsl(${s.hue} 70% 70%), hsl(${(s.hue + 40) % 360} 55% 32%))`,
                  }}
                />
                <div className="p-4">
                  <p className="text-base font-semibold text-navy">{s.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-navy/60">
                    <MapPin className="h-3.5 w-3.5" /> {s.addr}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </MobileShell>
  );
}
