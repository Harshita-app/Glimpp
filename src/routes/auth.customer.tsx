import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo, Wordmark } from "@/components/glimp/Logo";
import { Phone } from "lucide-react";

export const Route = createFileRoute("/auth/customer")({
  component: CustomerAuth,
});

function CustomerAuth() {
  return <AuthScreen title="Welcome to Glimp" subtitle="Sign in to start exploring" continueTo="/home" />;
}

export function AuthScreen({
  title,
  subtitle,
  continueTo,
}: {
  title: string;
  subtitle: string;
  continueTo: string;
}) {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col items-center px-6 pb-10 pt-20">
        <Logo size={88} />
        <Wordmark className="mt-4 text-3xl" />
        <h1 className="mt-12 font-display text-2xl font-semibold text-navy">{title}</h1>
        <p className="mt-1 text-sm text-navy/60">{subtitle}</p>

        <div className="mt-12 flex w-full flex-col gap-3">
          <Link
            to={continueTo}
            className="flex items-center justify-center gap-3 rounded-full border border-border bg-card px-6 py-4 text-base font-semibold text-navy shadow-soft active:scale-[0.98]"
          >
            <GoogleIcon /> Continue with Google
          </Link>
          <Link
            to={continueTo}
            className="flex items-center justify-center gap-3 rounded-full bg-navy px-6 py-4 text-base font-semibold text-navy-foreground active:scale-[0.98]"
          >
            <Phone className="h-5 w-5" /> Phone Number Login
          </Link>
        </div>

        <div className="mt-auto pt-8 text-center text-xs text-navy/50">
          Trouble signing in? <span className="text-brand underline">Get help</span>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 7.1 29.3 5 24 5 16.3 5 9.7 9.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-7.6l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C41 35.5 44 30.2 44 24c0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );
}
