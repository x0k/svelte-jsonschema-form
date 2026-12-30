<script lang="ts">
  import type { Snippet } from "svelte";

  import {
    type Node,
    isCustomizableOrPropertyNode,
    isObjectPropertyNode,
  } from "$lib/builder/index.js";

  import { getBuilderContext, type NodeRef } from "./context.svelte.js";
  import DropZone from "./drop-zone.svelte";
  import { getNodeContext } from "./node-context.js";
  import RootNode from "./root-node.svelte";

  interface Props {
    id: string;
    node: Node | undefined;
    placeholder?: Snippet;
    showRequired: boolean;
  }

  let {
    id,
    node = $bindable(),
    placeholder = defaultPlaceholder,
    showRequired,
  }: Props = $props();

  const ctx = getBuilderContext();
  const nodeCtx = getNodeContext();
  const nodeRef: NodeRef = {
    current() {
      return node;
    },
    update(n) {
      node = n;
    },
  };
</script>

{#if node}
  {#key node.id}
    <RootNode bind:node unmount={() => (node = undefined)} {showRequired} />
  {/key}
{:else}
  {@const droppable = ctx.createDroppable(nodeCtx, {
    id,
    accept: isCustomizableOrPropertyNode,
    onDrop(newNode) {
      node = isObjectPropertyNode(newNode) ? newNode.property : newNode;
      ctx.selectNode(nodeRef, showRequired);
    },
  })}
  <DropZone {placeholder} {droppable} />
{/if}
{#snippet defaultPlaceholder()}
  Drop form element here
{/snippet}
