import { OrganizationList } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";

export const metadata = { title: "Choose a workspace | Smart Presentations" };

export default function SelectOrganizationPage() {
  return (
    <AuthShell variant="app">
      <OrganizationList
        appearance={clerkAppearance}
        hidePersonal={false}
        afterSelectOrganizationUrl="/"
        afterSelectPersonalUrl="/"
        afterCreateOrganizationUrl="/organization/profile"
      />
    </AuthShell>
  );
}
