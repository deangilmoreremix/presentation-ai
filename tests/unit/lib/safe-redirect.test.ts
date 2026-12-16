import { describe, expect, it } from "vitest";
import { safeRedirect } from "@/lib/auth/safe-redirect";

describe("safeRedirect", () => {
  it("keeps same-site relative paths", () => {
    expect(safeRedirect("/templates")).toBe("/templates");
    expect(safeRedirect("/presentation/abc?x=1#y")).toBe("/presentation/abc?x=1#y");
  });

  it("uses the fallback when empty", () => {
    expect(safeRedirect(undefined)).toBe("/");
    expect(safeRedirect("")).toBe("/");
    expect(safeRedirect(null, "/home")).toBe("/home");
  });

  it("takes the first value of a repeated query parameter", () => {
    expect(safeRedirect(["/a", "/b"])).toBe("/a");
  });

  it("rejects absolute, protocol-relative and script URLs", () => {
    for (const bad of ["https://evil.com", "//evil.com", "/\\evil.com", "javascript:alert(1)", "evil.com", "/ok\nHost: x"]) {
      expect(safeRedirect(bad)).toBe("/");
    }
  });
});
