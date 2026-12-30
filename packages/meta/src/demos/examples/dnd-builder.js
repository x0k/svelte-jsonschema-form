import pageSvelte from "examples/basic-starter/src/routes/dnd-builder/+page.svelte?raw";

import { extraPackage } from "../../package.js";
import { defineExample, defineMeta, Tag, ExampleCategory } from "../model.js";

export const meta = defineMeta({
  category: ExampleCategory.UiExtension,
  title: "Drag-and-Drop Form Builder",
  description: "Build a form schema by dragging fields into place.",
  tags: [Tag.Dnd, Tag.Layout],
});

export default defineExample({
  dependencies: [extraPackage("svelteDnd")],
  files: {
    "src/routes/+page.svelte": pageSvelte,
  },
});
