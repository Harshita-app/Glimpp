import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { Camera, ImagePlus, Navigation, MapPin } from "lucide-react";

export const Route = createFileRoute("/scan")({
  component: Scan,
});

const matches = [
  { id: "raja-textiles", name: "Raja Textiles", score: 94, addr: "Chandni Chowk · 2.1 km", hue: 18 },
  { id: "silken-co", name: "Silken & Co.", score: 88, addr: "Karol Bagh · 4.0 km", hue: 320 },
  { id: "weave-house", name: "Weave House", score: 81, addr: "Lajpat Nagar · 5.7 km", hue: 200 },
];

function Scan() {
  return (
    <MobileShell>
      <PageHeader back="/home" title="Image Search" />

      <div className="px-5">
        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-navy/20 bg-card py-6 text-navy active:scale-[0.98]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
              <ImagePlus className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold">Upload Image</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 rounded-3xl bg-navy py-6 text-navy-foreground shadow-soft active:scale-[0.98]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/15">
              <Camera className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold">Open Camera</span>
          </button>
        </div>

        <div className="mt-6 flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold text-navy">Matching shops</h2>
          <span className="text-xs text-navy/55">Sorted by similarity & distance</span>
        </div>

        <ul className="mt-3 flex flex-col gap-3">
          {matches.map((m) => (
            <li key={m.id} className="overflow-hidden rounded-3xl bg-card shadow-soft">
              <div className="flex gap-3 p-3">
                <div
                  className="h-20 w-20 shrink-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(160deg, hsl(${m.hue} 70% 70%), hsl(${(m.hue + 40) % 360} 55% 32%))`,
                  }}
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-navy">{m.name}</p>
                    <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-semibold text-brand">
                      {m.score}% match
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 truncate text-xs text-navy/55">
                    <MapPin className="h-3 w-3" /> {m.addr}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Link
                      to="/shop/$id"
                      params={{ id: m.id }}
                      className="flex-1 rounded-full border border-navy/15 px-3 py-1.5 text-center text-xs font-semibold text-navy"
                    >
                      View
                    </Link>
                    <button className="flex flex-1 items-center justify-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-brand-foreground">
                      <Navigation className="h-3.5 w-3.5" /> Lead Me There
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </MobileShell>
  );
}
