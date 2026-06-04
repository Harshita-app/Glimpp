import { createFileRoute } from "@tanstack/react-router";
import { MobileShell } from "@/components/glimp/MobileShell";
import { PageHeader } from "@/components/glimp/PageHeader";
import { Logo } from "@/components/glimp/Logo";
import { Camera, Search, Navigation } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <MobileShell>
      <PageHeader back="/home" title="About" />

      <div className="px-5">
        <div className="flex flex-col items-center text-center">
          <Logo size={80} />
          <h2 className="mt-3 font-display text-2xl font-semibold text-navy">What is Glimp?</h2>
          <p className="mt-2 text-sm leading-relaxed text-navy/70">
            Glimp turns a single photo into a shortcut to the right shop. We connect curious
            shoppers with the local sellers who already have what they're looking for.
          </p>
        </div>

        <Section title="Our Mission">
          Make every local market visible — so neighborhood shops can compete with the algorithm,
          not against it.
        </Section>

        <Section title="Our Vision">
          A world where finding the perfect shop is as quick as snapping a picture, and where
          small sellers earn fair attention.
        </Section>

        <h3 className="mt-8 font-display text-lg font-semibold text-navy">How it works</h3>
        <ol className="mt-3 flex flex-col gap-3">
          {[
            { icon: Camera, t: "Snap or upload", d: "Take a photo of anything you want to find." },
            { icon: Search, t: "We match it", d: "Glimp scans local shop catalogs for visual matches." },
            { icon: Navigation, t: "Visit the shop", d: "Tap Lead Me There for directions to the closest pick." },
          ].map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="flex items-start gap-3 rounded-2xl bg-card p-3 shadow-soft">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">{i + 1}. {t}</p>
                <p className="mt-0.5 text-xs text-navy/60">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </MobileShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-3xl border border-border bg-card p-4 shadow-soft">
      <h3 className="font-display text-lg font-semibold text-navy">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-navy/70">{children}</p>
    </div>
  );
}
