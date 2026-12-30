<script lang="ts">
  import { drag, isDragged } from "@x0k/svelte-dnd";
  import type { Snippet } from "svelte";
  import type { ClassValue } from "svelte/elements";

  import {
    ERROR_STATUS,
    OK_STATUS,
    WARNING_STATUS,
    type Node,
    type OperatorStatus,
  } from "$lib/builder/index.js";
  import { cn } from "$lib/utils.js";

  import Container from "./container.svelte";
  import {
    getBuilderContext,
    type BuilderDraggable,
    type NodeRef,
  } from "./context.svelte.js";

  interface Props {
    node: Node;
    draggable: BuilderDraggable;
    showRequired: boolean;
    children: Snippet;
    class?: ClassValue;
    status?: OperatorStatus;
    disableSelection?: boolean;
    onSelect?: () => void;
  }

  let {
    node = $bindable(),
    class: className,
    draggable,
    children,
    disableSelection,
    onSelect,
    showRequired,
    status = OK_STATUS,
  }: Props = $props();

  const ctx = getBuilderContext();
  const nodeRef: NodeRef = {
    current() {
      return node;
    },
    update(v) {
      node = v;
    },
  };
  const selectNode = (e: Event) => {
    e.stopPropagation();
    if (disableSelection || ctx.selectedNode === node) {
      return;
    }
    ctx.selectNode(nodeRef, showRequired);
    onSelect?.();
  };
  const error = $derived(
    status & ERROR_STATUS || ctx.errors[node.id] !== undefined
  );
  const warning = $derived(
    status & WARNING_STATUS || ctx.warnings[node.id] !== undefined
  );
</script>

<Container
  data-draggable-id={draggable.id}
  data-dragged={isDragged(draggable) ? "true" : "false"}
  {@attach drag(draggable)}
  class={cn(
    isDragged(draggable) && "opacity-70",
    ctx.selectedNode?.id === node.id
      ? "border-primary"
      : error
        ? "border-destructive"
        : warning && "border-chart-3",
    className
  )}
  role="button"
  tabindex={0}
  onkeydown={(e) => {
    if (e.code === "Enter" || e.code === "Space") {
      selectNode(e);
    }
  }}
  onclick={selectNode}
  {children}
/>
