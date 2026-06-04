import { createFileRoute } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faq")({
  component: Faq,
});

const faqs = [
  { q: "How does image matching work?", a: "We extract visual features from your photo and compare them against products uploaded by nearby shops. The closest matches surface first." },
  { q: "Are my images private?", a: "Yes. Uploaded images are processed for the search and discarded within 24 hours. We never share them with shopkeepers." },
  { q: "Can I choose another market?", a: "Absolutely. Open the filters on the home page to switch market areas, categories, or shop types." },
  { q: "How accurate are results?", a: "Match accuracy depends on photo quality and the depth of a shop's catalog. Most users find what they need within the top 3 results." },
  { q: "Are shop videos visible?", a: "Yes — every shop can post short inventory videos. They appear on the shop page and in trending feeds." },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <MobileShell>
      <PageHeader back="/home" title="FAQ" />
      <div className="px-5">
        <p className="text-sm text-navy/60">Answers to the things people ask us most.</p>

        <ul className="mt-5 flex flex-col gap-2.5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="overflow-hidden rounded-2xl bg-card shadow-soft">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-navy">{f.q}</span>
                  <ChevronDown className={cn("h-4 w-4 text-navy/50 transition-transform", isOpen && "rotate-180")} />
                </button>
                <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm leading-relaxed text-navy/70">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </MobileShell>
  );
}
