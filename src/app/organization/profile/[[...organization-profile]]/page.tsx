import { OrganizationProfile } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";

export const metadata = { title: "Organization | Smart Presentations" };

export default function OrganizationProfilePage() {
  return (
    <AuthShell variant="app">
      <OrganizationProfile appearance={clerkAppearance} path="/organization/profile" routing="path" />
    </AuthShell>
  );
}
