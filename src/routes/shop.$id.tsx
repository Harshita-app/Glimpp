import { createFileRoute } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { Navigation, Bookmark, MapPin, Star } from "lucide-react";

export const Route = createFileRoute("/shop/$id")({
  component: ShopDetail,
});

const shops: Record<string, { name: string; tag: string; desc: string; addr: string; dist: string; hue: number }> = {
  "raja-textiles": {
    name: "Raja Textiles",
    tag: "Silk sarees & ethnic wear",
    desc: "Four generations of handpicked silk weaves from Banaras and Kanchipuram. Wholesale & retail.",
    addr: "Lane 3, Chandni Chowk, Delhi",
    dist: "2.1 km away",
    hue: 18,
  },
};

function ShopDetail() {
  const { id } = Route.useParams();
  const shop = shops[id] ?? {
    name: "Local Shop",
    tag: "Curated finds",
    desc: "A neighborhood favorite with carefully selected goods.",
    addr: "Local market area",
    dist: "Nearby",
    hue: 200,
  };

  return (
    <MobileShell withNav={false}>
      <div className="relative">
        <div
          className="h-64 w-full"
          style={{ background: `linear-gradient(160deg, hsl(${shop.hue} 70% 70%), hsl(${(shop.hue + 40) % 360} 55% 32%))` }}
        />
        <PageHeader
          back="/home"
          right={
            <button
              aria-label="Save"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-navy shadow-soft"
            >
              <Bookmark className="h-5 w-5" />
            </button>
          }
        />
        <div className="absolute left-5 top-52 h-20 w-20 rounded-3xl border-4 border-cream bg-navy" />
      </div>

      <div className="px-5 pt-12">
        <h1 className="font-display text-2xl font-semibold text-navy">{shop.name}</h1>
        <p className="mt-0.5 text-sm text-navy/60">{shop.tag}</p>

        <div className="mt-3 flex items-center gap-3 text-xs text-navy/65">
          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-brand text-brand" /> 4.8</span>
          <span>·</span>
          <span>{shop.dist}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-navy/75">{shop.desc}</p>

        <div className="mt-4 rounded-2xl border border-border bg-card p-3">
          <p className="flex items-start gap-2 text-sm text-navy">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {shop.addr}
          </p>
        </div>

        <div className="mt-5">
          <h2 className="font-display text-base font-semibold text-navy">Similar products found</h2>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 w-24 shrink-0 rounded-2xl"
                style={{ background: `linear-gradient(160deg, hsl(${(shop.hue + i * 30) % 360} 65% 70%), hsl(${(shop.hue + i * 30 + 40) % 360} 50% 32%))` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 pb-10">
          <button className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-base font-semibold text-brand-foreground shadow-soft active:scale-[0.98]">
            <Navigation className="h-5 w-5" /> Lead Me There
          </button>
          <button className="flex items-center justify-center gap-2 rounded-full border-2 border-navy bg-card px-6 py-4 text-base font-semibold text-navy active:scale-[0.98]">
            <Bookmark className="h-5 w-5" /> Save Shop
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
