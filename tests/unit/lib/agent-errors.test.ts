import { describe, expect, it } from "vitest";

import { describeAgentError } from "@/lib/ai/agent-errors";

describe("describeAgentError", () => {
  it("explains a rejected OpenAI key", () => {
    const msg = describeAgentError(
      new Error("401 Incorrect API key provided: sk-proj-****YqIA."),
    );
    expect(msg).toMatch(/rejected the API key/);
  });

  it("explains rate limits", () => {
    expect(describeAgentError(new Error("429 You exceeded your current quota"))).toMatch(/rate limited/);
  });

  it("passes other errors through", () => {
    expect(describeAgentError(new Error("Stream error"))).toBe("Stream error");
  });
});
