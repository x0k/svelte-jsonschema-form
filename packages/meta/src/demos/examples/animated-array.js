import pageSvelte from "examples/basic-starter/src/routes/animated-array/+page.svelte?raw";
import animatedArraySvelte from "examples/basic-starter/src/routes/animated-array/animated-array.svelte?raw";
import contextSvelte from "examples/basic-starter/src/routes/animated-array/context.svelte.ts?raw";

import { extraPackage } from "../../package.js";
import { defineExample, defineMeta, Tag, ExampleCategory } from "../model.js";

export const meta = defineMeta({
  category: ExampleCategory.UiExtension,
  title: "Animated Array",
  description:
    "Array field with drag-and-drop reordering and animated transitions.",
  tags: [Tag.CustomComponent, Tag.Dnd],
});

export default defineExample({
  dependencies: [extraPackage("svelteDnd")],
  files: {
    "src/routes/+page.svelte": pageSvelte,
    "src/routes/animated-array.svelte": animatedArraySvelte,
    "src/routes/context.svelte.ts": contextSvelte,
  },
});
