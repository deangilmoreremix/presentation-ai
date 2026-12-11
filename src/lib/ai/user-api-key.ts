import "server-only";

import { auth } from "@clerk/nextjs/server";
import { env } from "@/env";
import { decryptApiKey } from "@/lib/crypto/key-encryption";
import { createClient } from "@/lib/supabase/server";

/**
 * Reads and decrypts the OpenAI key a signed-in user saved with
 * "store on server" in Settings. Returns null when there is none.
 */
export async function getStoredUserApiKey(clerkId: string): Promise<string | null> {
  try {
    const supabase = await createClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("users")
      .select("openai_api_key_encrypted, openai_api_key_iv")
      .eq("clerk_id", clerkId)
      .maybeSingle<{ openai_api_key_encrypted: string | null; openai_api_key_iv: string | null }>();

    if (error || !data?.openai_api_key_encrypted || !data.openai_api_key_iv) return null;
    return await decryptApiKey(data.openai_api_key_encrypted, clerkId, data.openai_api_key_iv);
  } catch (error) {
    console.error("Failed to read stored OpenAI API key:", error);
    return null;
  }
}

/**
 * Which OpenAI key a request should use, in order:
 * 1. a key sent with the request (saved in the user's browser),
 * 2. the key the signed-in user stored on the server,
 * 3. the site-wide OPENAI_API_KEY.
 */
export async function resolveOpenAIKey(providedKey?: string | null): Promise<string | undefined> {
  const provided = providedKey?.trim();
  if (provided) return provided;

  try {
    const { userId } = await auth();
    if (userId) {
      const stored = await getStoredUserApiKey(userId);
      if (stored) return stored;
    }
  } catch {
    // auth() is unavailable outside a request; fall through to the site key.
  }

  return env.OPENAI_API_KEY?.trim() || undefined;
}
