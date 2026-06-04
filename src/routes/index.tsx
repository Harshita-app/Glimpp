import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo, Wordmark } from "@/components/glimp/Logo";
import { ArrowRight, Store } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glimp — Discover shops around you" },
      { name: "description", content: "Snap a photo, find the shop. Glimp connects you with local markets." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-6 pb-10 pt-16">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative">
            <div className="absolute -inset-10 -z-10 rounded-full bg-brand/10 blur-3xl" />
            <Logo size={132} />
          </div>
          <Wordmark className="mt-6 text-5xl" />
          <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-navy/65">
            Snap a photo. Find the shop.
            <br /> Discover what's around you.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          <Link
            to="/home"
            className="group flex items-center justify-between rounded-full bg-brand px-7 py-4 text-base font-semibold text-brand-foreground shadow-soft transition-transform active:scale-[0.98]"
          >
            <span>Explore Markets</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/auth/shopkeeper"
            className="flex items-center justify-between rounded-full border-2 border-navy bg-card px-7 py-4 text-base font-semibold text-navy transition-transform active:scale-[0.98]"
          >
            <span>Shopkeeper Login</span>
            <Store className="h-5 w-5" />
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-navy/45">
          By continuing you agree to Glimp's Terms & Privacy.
        </p>
      </div>
    </div>
  );
}
