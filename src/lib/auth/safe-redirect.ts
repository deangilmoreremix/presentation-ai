/**
 * Accepts only same-site relative paths ("/templates?x=1") so a `redirect`
 * query value can never send a user to another site after signing in.
 */
export function safeRedirect(value: string | string[] | null | undefined, fallback = "/"): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return fallback;
  if (!raw.startsWith("/")) return fallback;
  // "//evil.com" and "/\evil.com" are treated as absolute URLs by browsers.
  if (raw.startsWith("//") || raw.startsWith("/\\")) return fallback;
  if (/[\u0000-\u001f]/.test(raw)) return fallback;
  return raw;
}
