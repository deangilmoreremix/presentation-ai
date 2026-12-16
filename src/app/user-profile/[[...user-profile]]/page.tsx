import { UserProfile } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";

export const metadata = { title: "Account | Smart Presentations" };

export default function UserProfilePage() {
  return (
    <AuthShell variant="app">
      <UserProfile appearance={clerkAppearance} path="/user-profile" routing="path" />
    </AuthShell>
  );
}
