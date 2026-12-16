import { SignIn } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/AuthShell";
import { clerkAppearance } from "@/components/auth/clerk-appearance";
import { safeRedirect } from "@/lib/auth/safe-redirect";

export const metadata = { title: "Sign in | Smart Presentations" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[] }>;
}) {
  const redirectTo = safeRedirect((await searchParams).redirect);
  return (
    <AuthShell>
      <SignIn
        appearance={clerkAppearance}
        path="/sign-in"
        routing="path"
        signUpUrl={`/sign-up?redirect=${encodeURIComponent(redirectTo)}`}
        forceRedirectUrl={redirectTo}
      />
    </AuthShell>
  );
}
