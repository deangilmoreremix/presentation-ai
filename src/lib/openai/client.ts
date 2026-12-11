import OpenAI from "openai";
import { getStoredUserApiKey, resolveOpenAIKey } from "@/lib/ai/user-api-key";

/**
 * Creates an OpenAI client with the provided API key or fallback.
 * Used by all AI generation actions.
 * Key order: the provided key, then the signed-in user's server-stored key,
 * then OPENAI_API_KEY.
 *
 * This module is safe to import even when OPENAI_API_KEY is missing.
 * The missing-key check happens lazily inside getOpenAIClient().
 */
export async function getOpenAIClient(_userId?: string, providedApiKey?: string): Promise<OpenAI> {
  const apiKey = await resolveOpenAIKey(providedApiKey);

  if (!apiKey) {
    throw new Error(
      "No OpenAI API key is configured. Add your OpenAI API key in Settings."
    );
  }

  return new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: false, // Server-side only
  });
}

/**
 * Returns the user's server-stored OpenAI key, or null to fall back to OPENAI_API_KEY.
 */
export async function resolveUserApiKey(userId?: string): Promise<string | null> {
  return userId ? getStoredUserApiKey(userId) : null;
}
