import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/glimp/PageHeader";
import { ImagePlus } from "lucide-react";
import { Field, Stepper } from "./shopkeeper.onboarding";

export const Route = createFileRoute("/shopkeeper/details")({
  component: OnboardingStep2,
});

function OnboardingStep2() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto w-full max-w-[480px] pb-10">
        <PageHeader back="/shopkeeper/onboarding" title="About Your Shop" />

        <div className="px-5">
          <Stepper step={2} />

          <form className="mt-6 flex flex-col gap-4">
            <Field label="About Shop" placeholder="One-line tagline" />
            <Field label="Shop Description" placeholder="Tell customers what makes your shop special" textarea />

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-navy/80">Shop Banner</span>
              <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-navy/20 bg-card text-navy/60">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <ImagePlus className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-navy">Upload Shop Banner</p>
                <p className="text-xs text-navy/50">PNG or JPG · up to 5 MB</p>
              </div>
            </label>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/shopkeeper/onboarding"
                className="flex items-center justify-center rounded-full border-2 border-navy bg-card px-6 py-4 text-base font-semibold text-navy"
              >
                Cancel
              </Link>
              <Link
                to="/shopkeeper/dashboard"
                className="flex items-center justify-center rounded-full bg-brand px-6 py-4 text-base font-semibold text-brand-foreground shadow-soft"
              >
                Next
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
