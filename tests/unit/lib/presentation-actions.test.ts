import { beforeEach, describe, expect, it, vi } from "vitest";

const DOC_ID = "11111111-1111-1111-1111-111111111111";
const PRES_ROW_ID = "22222222-2222-2222-2222-222222222222";

const insertedRows: Record<string, unknown>[] = [];

function tableMock(table: string) {
  return {
    insert: vi.fn((row: Record<string, unknown>) => {
      insertedRows.push({ table, ...row });
      return {
        select: () => ({
          single: async () =>
            table === "base_documents"
              ? { data: { id: DOC_ID }, error: null }
              : { data: { id: PRES_ROW_ID, document_id: DOC_ID }, error: null },
        }),
      };
    }),
  };
}

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(async () => ({ from: (t: string) => tableMock(t) })),
  getClerkUserId: vi.fn(async () => "user_test"),
}));
vi.mock("@/server/share/authorization", () => ({
  canReadDocument: vi.fn(),
  canEditDocument: vi.fn(),
  getSessionIdentity: vi.fn(),
}));
vi.mock("next/navigation", () => ({ notFound: vi.fn() }));

import { createPresentation } from "@/app/_actions/notebook/presentation/presentationActions";

describe("createPresentation", () => {
  beforeEach(() => {
    insertedRows.length = 0;
  });

  it("returns the base_documents id (used by /presentation/<id>) and the title", async () => {
    const result = await createPresentation({
      content: { slides: [] },
      title: "My Deck",
    });

    expect(result.success).toBe(true);
    expect(result.presentation?.id).toBe(DOC_ID);
    expect(result.presentation?.presentationId).toBe(PRES_ROW_ID);
    expect(result.presentation?.title).toBe("My Deck");
    expect(insertedRows.find((r) => r.table === "presentations")?.document_id).toBe(DOC_ID);
  });
});
