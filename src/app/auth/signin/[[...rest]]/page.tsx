import { redirect } from "next/navigation";
import { safeRedirect } from "@/lib/auth/safe-redirect";

/** Old sign-in URL: forward to /sign-in, keeping where the user was going. */
export default async function LegacySignIn({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[]; callbackUrl?: string | string[] }>;
}) {
  const params = await searchParams;
  const to = safeRedirect(params.redirect ?? params.callbackUrl);
  redirect(`/sign-in?redirect=${encodeURIComponent(to)}`);
}
