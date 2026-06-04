import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";

export const Route = createFileRoute("/home")({
  component: Home,
});

const trending = [
  { id: "raja-textiles", name: "Raja Textiles", tag: "Silk sarees", hue: 18 },
  { id: "blue-spice", name: "Blue Spice Co.", tag: "Whole spices", hue: 220 },
  { id: "marigold-jewels", name: "Marigold Jewels", tag: "Gold & silver", hue: 48 },
  { id: "lotus-pottery", name: "Lotus Pottery", tag: "Handmade clay", hue: 340 },
  { id: "green-grocers", name: "Green Grocers", tag: "Fresh produce", hue: 130 },
  { id: "old-town-books", name: "Old Town Books", tag: "Rare prints", hue: 260 },
];

function Home() {
  return (
    <MobileShell>
      <PageHeader menu />

      <div className="px-5">
        <h1 className="font-display text-3xl font-semibold leading-tight text-navy">
          See what's <span className="text-brand">trending</span>
        </h1>
        <p className="mt-1 text-sm text-navy/60">Fresh finds from shops near you.</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {trending.map((t) => (
            <Link
              key={t.id}
              to="/shop/$id"
              params={{ id: t.id }}
              className="group overflow-hidden rounded-3xl bg-card shadow-soft transition-transform active:scale-[0.98]"
            >
              <div
                className="aspect-[3/4] w-full"
                style={{
                  background: `linear-gradient(160deg, hsl(${t.hue} 70% 75%), hsl(${(t.hue + 30) % 360} 55% 35%))`,
                }}
              />
              <div className="p-3">
                <p className="truncate text-sm font-semibold text-navy">{t.name}</p>
                <p className="mt-0.5 truncate text-xs text-navy/55">{t.tag}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
