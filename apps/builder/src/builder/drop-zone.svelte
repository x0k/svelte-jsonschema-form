<script lang="ts">
  import { drop, isOver } from "@x0k/svelte-dnd";
  import type { Snippet } from "svelte";

  import {
    getBuilderContext,
    type BuilderDroppable,
  } from "./context.svelte.js";

  interface Props {
    droppable: BuilderDroppable;
    placeholder: Snippet;
  }

  const { droppable, placeholder }: Props = $props();
  const ctx = getBuilderContext();
</script>

<div
  class={[
    "flex h-full w-full items-center justify-center rounded-md border-2 border-dashed p-6",
    isOver(droppable) && "border-chart-2 bg-chart-2/5",
  ]}
  data-testid="drop-zone"
  data-drop-id={droppable.id}
  data-over={isOver(droppable) ? "true" : "false"}
  data-ready={ctx.isDroppableReady(droppable) ? "true" : "false"}
  {@attach drop(droppable)}
>
  <div
    data-testid="drop-zone-placeholder"
    class={[
      "text-center text-lg font-medium",
      ctx.isDroppableReady(droppable)
        ? "text-foreground"
        : "text-muted-foreground",
    ]}
  >
    {@render placeholder()}
  </div>
</div>
