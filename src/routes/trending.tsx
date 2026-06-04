import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { Flame } from "lucide-react";

export const Route = createFileRoute("/trending")({
  component: Trending,
});

const list = [
  { id: "raja-textiles", name: "Raja Textiles", tag: "Silk sarees · 4.8 ★", hue: 18, rank: "+12%" },
  { id: "blue-spice", name: "Blue Spice Co.", tag: "Whole spices · 4.7 ★", hue: 220, rank: "+9%" },
  { id: "marigold-jewels", name: "Marigold Jewels", tag: "Gold & silver · 4.9 ★", hue: 48, rank: "+7%" },
  { id: "lotus-pottery", name: "Lotus Pottery", tag: "Handmade clay · 4.6 ★", hue: 340, rank: "+5%" },
];

function Trending() {
  return (
    <MobileShell>
      <PageHeader menu title="Trending" />
      <div className="px-5">
        <p className="text-sm text-navy/60">What people are exploring this week.</p>

        <ul className="mt-5 flex flex-col gap-3">
          {list.map((t, i) => (
            <li key={t.id}>
              <Link
                to="/shop/$id"
                params={{ id: t.id }}
                className="flex items-center gap-3 rounded-3xl bg-card p-3 shadow-soft active:scale-[0.99]"
              >
                <div
                  className="h-16 w-16 shrink-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(160deg, hsl(${t.hue} 70% 70%), hsl(${(t.hue + 40) % 360} 55% 35%))`,
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-brand">#{i + 1}</span>
                    <p className="truncate text-sm font-semibold text-navy">{t.name}</p>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-navy/55">{t.tag}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                  <Flame className="h-3 w-3" /> {t.rank}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </MobileShell>
  );
}
