import { beforeEach, describe, expect, it, vi } from "vitest";

const authMock = vi.fn();
const maybeSingle = vi.fn();
const eq = vi.fn(() => ({ maybeSingle }));
const decryptMock = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("@clerk/nextjs/server", () => ({ auth: () => authMock() }));
vi.mock("@/env", () => ({ env: { OPENAI_API_KEY: "sk-site" } }));
vi.mock("@/lib/crypto/key-encryption", () => ({
  decryptApiKey: (...args: unknown[]) => decryptMock(...args),
}));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ from: () => ({ select: () => ({ eq }) }) }),
}));

import { resolveOpenAIKey } from "@/lib/ai/user-api-key";

describe("resolveOpenAIKey", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authMock.mockResolvedValue({ userId: "user_1" });
    maybeSingle.mockResolvedValue({
      data: { openai_api_key_encrypted: "enc", openai_api_key_iv: "iv" },
      error: null,
    });
    decryptMock.mockResolvedValue("sk-stored");
  });

  it("prefers a key sent with the request", async () => {
    expect(await resolveOpenAIKey("  sk-browser  ")).toBe("sk-browser");
    expect(authMock).not.toHaveBeenCalled();
  });

  it("uses the signed-in user's server-stored key, looked up by clerk_id", async () => {
    expect(await resolveOpenAIKey()).toBe("sk-stored");
    expect(eq).toHaveBeenCalledWith("clerk_id", "user_1");
    expect(decryptMock).toHaveBeenCalledWith("enc", "user_1", "iv");
  });

  it("falls back to the site key when the user stored none", async () => {
    maybeSingle.mockResolvedValue({ data: null, error: null });
    expect(await resolveOpenAIKey()).toBe("sk-site");
  });

  it("falls back to the site key for signed-out visitors", async () => {
    authMock.mockResolvedValue({ userId: null });
    expect(await resolveOpenAIKey(undefined)).toBe("sk-site");
  });

  it("falls back to the site key when decryption fails", async () => {
    decryptMock.mockRejectedValue(new Error("bad key"));
    expect(await resolveOpenAIKey()).toBe("sk-site");
  });
});
