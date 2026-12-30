<script lang="ts">
  import { noop } from "@sjsf/form/lib/function";
  import { drag, isDragged } from "@x0k/svelte-dnd";
  import type { Snippet } from "svelte";

  import type { Node } from "$lib/builder/index.js";

  import { getBuilderContext } from "./context.svelte.js";

  interface Props {
    id: string;
    createNode: () => Node;
    title: string;
    icon: Snippet;
  }

  const { id, createNode, title, icon }: Props = $props();

  const ctx = getBuilderContext();
  // svelte-ignore state_referenced_locally
  const draggable = ctx.createDraggable({
    id,
    unmount: noop,
    get node() {
      return createNode();
    },
  });
</script>

<div
  data-testid="palette-item"
  data-palette-id={id}
  data-dragged={isDragged(draggable) ? "true" : "false"}
  class={[
    "bg-background hover:bg-accent flex cursor-grab items-center gap-2 rounded-md border p-2 select-none",
    isDragged(draggable) && "bg-accent",
  ]}
  {@attach drag(draggable)}
>
  {@render icon()}
  <span class="text-foreground text-sm font-medium">{title}</span>
</div>
