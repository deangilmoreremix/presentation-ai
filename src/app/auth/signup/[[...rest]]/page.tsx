import { redirect } from "next/navigation";
import { safeRedirect } from "@/lib/auth/safe-redirect";

/** Old sign-up URL: forward to /sign-up, keeping where the user was going. */
export default async function LegacySignUp({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[]; callbackUrl?: string | string[] }>;
}) {
  const params = await searchParams;
  const to = safeRedirect(params.redirect ?? params.callbackUrl);
  redirect(`/sign-up?redirect=${encodeURIComponent(to)}`);
}
