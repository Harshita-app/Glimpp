import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "./auth.customer";

export const Route = createFileRoute("/auth/shopkeeper")({
  component: () => (
    <AuthScreen
      title="Shopkeeper Login"
      subtitle="Manage your shop on Glimp"
      continueTo="/shopkeeper/onboarding"
    />
  ),
});
