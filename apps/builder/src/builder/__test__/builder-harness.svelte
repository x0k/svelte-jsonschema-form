<script lang="ts">
  import type { HighlighterCore } from "shiki/core";

  import { TooltipProvider } from "$lib/components/ui/tooltip/index.js";

  import { setShadcnContext } from "../../shadcn-context.js";
  import Builder from "../builder.svelte";
  import { BuilderContext } from "../context.svelte.js";

  const highlighter = {
    codeToHtml: () => "<pre><code></code></pre>",
  } as unknown as HighlighterCore;

  setShadcnContext();
  const ctx = new BuilderContext(highlighter);
  ctx.livePreview = false;
</script>

<TooltipProvider delayDuration={0}>
  <Builder {ctx} />
</TooltipProvider>
