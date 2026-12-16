import { SignUp } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";
import { safeRedirect } from "@/lib/auth/safe-redirect";

export const metadata = { title: "Create your account | Smart Presentations" };

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[] }>;
}) {
  const redirectTo = safeRedirect((await searchParams).redirect);
  return (
    <AuthShell>
      <SignUp
        appearance={clerkAppearance}
        path="/sign-up"
        routing="path"
        signInUrl={`/sign-in?redirect=${encodeURIComponent(redirectTo)}`}
        forceRedirectUrl={redirectTo}
      />
    </AuthShell>
  );
}
