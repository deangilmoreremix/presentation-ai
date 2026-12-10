import { createTPlatePlugin } from "platejs/react";

type MaybePoint = { path?: unknown; offset?: unknown } | null | undefined;

type GuardedEditor = {
  selection: { anchor?: MaybePoint; focus?: MaybePoint } | null;
  apply: (operation: unknown) => void;
  onChange: (options?: unknown) => void;
};

function isValidPoint(point: MaybePoint): boolean {
  return (
    !!point && Array.isArray(point.path) && typeof point.offset === "number"
  );
}

/**
 * slate-react's useSelected() runs `Range.intersection(nodeRange,
 * editor.selection)` in a deferred selector for every element. If anything
 * leaves `editor.selection` with a missing anchor/focus point (seen when
 * typing "/" on a new line right after bold text in a fresh template deck),
 * that selector throws "Cannot read properties of undefined (reading 'path')"
 * and the error boundary takes down the whole editor. Drop an incomplete
 * selection before slate-react's selectors see it; the next click/keypress
 * sets a valid one again.
 */
export const SelectionGuardPlugin = createTPlatePlugin({
  key: "selection-guard",
  extendEditor: ({ editor }) => {
    const target = editor as unknown as GuardedEditor;
    const repair = () => {
      const selection = target.selection;
      if (
        selection &&
        (!isValidPoint(selection.anchor) || !isValidPoint(selection.focus))
      ) {
        target.selection = null;
      }
    };

    const { apply, onChange } = target;
    target.apply = (operation) => {
      apply(operation);
      repair();
    };
    target.onChange = (options) => {
      repair();
      onChange(options);
    };
    return editor;
  },
});
