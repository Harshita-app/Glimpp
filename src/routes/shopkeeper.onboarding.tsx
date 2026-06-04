import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/glimp/PageHeader";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/shopkeeper/onboarding")({
  component: OnboardingStep1,
});

function OnboardingStep1() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto w-full max-w-[480px] pb-10">
        <PageHeader back="/" title="Shop Details" />

        <div className="px-5">
          <Stepper step={1} />

          <form className="mt-6 flex flex-col gap-4">
            <Field label="Shop Name" placeholder="e.g. Kumar Textiles" />
            <Field label="Shop Address" placeholder="House no., street, area" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="City" placeholder="City" />
              <Field label="State" placeholder="State" />
            </div>

            <div className="mt-2 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="relative h-52 bg-[linear-gradient(135deg,#e9ecf5_0%,#dbe2f0_50%,#cfd9eb_100%)]">
                {/* Faux map grid */}
                <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--color-navy)/0.08_1px,transparent_1px),linear-gradient(90deg,var(--color-navy)/0.08_1px,transparent_1px)] [background-size:28px_28px]" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-soft">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="-mt-1 h-3 w-3 rotate-45 bg-brand" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-navy">
                  Drag pin to set location
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/"
                className="flex items-center justify-center rounded-full border-2 border-navy bg-card px-6 py-4 text-base font-semibold text-navy"
              >
                Cancel
              </Link>
              <Link
                to="/shopkeeper/details"
                className="flex items-center justify-center rounded-full bg-brand px-6 py-4 text-base font-semibold text-brand-foreground shadow-soft"
              >
                Save
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function Stepper({ step }: { step: 1 | 2 }) {
  return (
    <div className="flex items-center gap-2">
      <span className={dot(step >= 1)} />
      <span className="h-[2px] flex-1 rounded-full bg-navy/10">
        <span className={`block h-full rounded-full bg-brand transition-all ${step === 2 ? "w-full" : "w-1/2"}`} />
      </span>
      <span className={dot(step >= 2)} />
    </div>
  );
}

function dot(active: boolean) {
  return `h-2.5 w-2.5 rounded-full ${active ? "bg-brand" : "bg-navy/15"}`;
}

export function Field({
  label,
  placeholder,
  textarea,
}: {
  label: string;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-navy/80">{label}</span>
      {textarea ? (
        <textarea
          rows={4}
          placeholder={placeholder}
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      )}
    </label>
  );
}
