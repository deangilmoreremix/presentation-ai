import { describe, expect, it } from "vitest";

import { type PlateSlide } from "@/components/notebook/presentation/utils/parser";
import { getSlideCustomStyles } from "@/components/presentation/editor/utils/slide-format-styles";

const templateSlide = {
  id: "s1",
  content: [],
  layoutType: "background",
  aspectRatio: { type: "ratio", value: "16:9" },
  rootImage: { query: "page", url: "https://cdn.ppttemplate.ai/x/v3/00.jpg" },
} as PlateSlide;

describe("getSlideCustomStyles background sizing", () => {
  it("covers the 16:9 box while editing", () => {
    expect(getSlideCustomStyles(templateSlide, false, {}).backgroundSize).toBe("cover");
  });

  it("shows the whole template page in present mode", () => {
    expect(getSlideCustomStyles(templateSlide, true, {}).backgroundSize).toBe("contain");
  });

  it("keeps cover for fluid background slides in present mode", () => {
    const fluid = { ...templateSlide, aspectRatio: { type: "fluid" } } as PlateSlide;
    expect(getSlideCustomStyles(fluid, true, {}).backgroundSize).toBe("cover");
  });
});
