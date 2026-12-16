import { CreateOrganization } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";

export const metadata = { title: "Create an organization | Smart Presentations" };

export default function CreateOrganizationPage() {
  return (
    <AuthShell variant="app">
      <CreateOrganization appearance={clerkAppearance} afterCreateOrganizationUrl="/organization/profile" />
    </AuthShell>
  );
}
