import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/glimp/PageHeader";
import { MobileShell } from "@/components/glimp/MobileShell";
import { Search, Plus, Play, Eye } from "lucide-react";

export const Route = createFileRoute("/shopkeeper/dashboard")({
  component: Dashboard,
});

const chips = ["Market Area", "Category", "Shop Type"];

const videos = [
  { title: "New cotton stock", views: "1.2k", status: "Live" },
  { title: "Wedding collection", views: "842", status: "Live" },
  { title: "Bulk wholesale rates", views: "318", status: "Processing" },
  { title: "Festive offers", views: "2.4k", status: "Live" },
];

function Dashboard() {
  return (
    <MobileShell>
      <PageHeader menu title="My Shop" />

      <div className="px-5">
        <label className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3 shadow-soft">
          <Search className="h-4 w-4 text-navy/50" />
          <input
            type="text"
            placeholder="Search inventory"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-navy/40"
          />
        </label>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {chips.map((c) => (
            <button
              key={c}
              className="shrink-0 rounded-full border border-navy/15 bg-card px-4 py-2 text-xs font-medium text-navy/80 hover:border-brand hover:text-brand"
            >
              {c}
            </button>
          ))}
        </div>

        <h2 className="mt-6 font-display text-lg font-semibold text-navy">Your inventory</h2>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {videos.map((v, i) => (
            <div key={v.title} className="overflow-hidden rounded-3xl bg-card shadow-soft">
              <div
                className="relative aspect-[3/4] w-full"
                style={{
                  background: `linear-gradient(135deg, hsl(${30 + i * 40} 60% 70%), hsl(${260 - i * 20} 50% 35%))`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent" />
                <div className="absolute right-2 top-2 rounded-full bg-cream/90 px-2 py-0.5 text-[10px] font-semibold text-navy">
                  {v.status}
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-navy">
                    <Play className="h-4 w-4 fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="truncate text-xs font-semibold text-cream">{v.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-cream/80">
                    <Eye className="h-3 w-3" /> {v.views}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Upload new video"
        className="fixed bottom-28 right-[max(1rem,calc((100vw-480px)/2+1rem))] z-30 flex h-14 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-navy-foreground shadow-soft active:scale-95"
      >
        <Plus className="h-5 w-5" /> Upload Video
      </button>
    </MobileShell>
  );
}
