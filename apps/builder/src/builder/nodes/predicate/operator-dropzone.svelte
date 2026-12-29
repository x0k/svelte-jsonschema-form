<script lang="ts">
  import {
    type OperatorNode,
    detectApplicableOperators,
    isOperatorNode,
  } from "$lib/builder/index.js";

  import { getBuilderContext } from "../../context.svelte.js";
  import DropZone from "../../drop-zone.svelte";
  import { getNodeContext } from "../../node-context.js";
  import RootNode from "../../root-node.svelte";
  import { getPredicateContext } from "./context.js";

  interface Props {
    id: string;
    node: OperatorNode | undefined;
  }

  let { id, node = $bindable() }: Props = $props();

  const ctx = getBuilderContext();
  const nodeCtx = getNodeContext();
  const pCtx = getPredicateContext();
  const applicableOperators = $derived(
    detectApplicableOperators(pCtx.node, true)
  );
</script>

{#if node}
  {#key node.id}
    <RootNode
      showRequired={false}
      bind:node
      unmount={() => {
        node = undefined;
      }}
    />
  {/key}
{:else}
  {@const droppable = ctx.createDroppable(nodeCtx, {
    id,
    accept: (node): node is OperatorNode =>
      isOperatorNode(node) && applicableOperators.has(node.op),
    onDrop(n) {
      node = n;
    },
  })}
  <DropZone {droppable}>
    {#snippet placeholder()}
      Drop operator here
    {/snippet}
  </DropZone>
{/if}
