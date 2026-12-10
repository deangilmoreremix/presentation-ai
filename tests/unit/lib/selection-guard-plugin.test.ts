import { createPlateEditor } from "platejs/react";
import { describe, expect, it } from "vitest";

import { SelectionGuardPlugin } from "@/components/presentation/editor/plugins/selection-guard-plugin";

function makeEditor() {
  return createPlateEditor({
    plugins: [SelectionGuardPlugin],
    value: [{ type: "p", children: [{ text: "hello" }] }],
  });
}

describe("SelectionGuardPlugin", () => {
  it("drops a selection that is missing its focus point", () => {
    const editor = makeEditor();
    (editor as unknown as { selection: unknown }).selection = {
      anchor: { path: [0, 0], offset: 0 },
    };
    editor.onChange();
    expect(editor.selection).toBeNull();
  });

  it("keeps a valid selection", () => {
    const editor = makeEditor();
    editor.tf.select({ path: [0, 0], offset: 2 });
    editor.onChange();
    expect(editor.selection).toEqual({
      anchor: { path: [0, 0], offset: 2 },
      focus: { path: [0, 0], offset: 2 },
    });
  });
});
