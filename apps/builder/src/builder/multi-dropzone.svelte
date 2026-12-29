<script lang="ts" generics="N extends Node">
  import type { Node } from "$lib/builder/index.js";

  import { getBuilderContext } from "./context.svelte.js";
  import DropIndicator from "./drop-indicator.svelte";
  import DropZone from "./drop-zone.svelte";
  import Index from "./index.svelte";
  import { getNodeContext } from "./node-context.js";
  import RootNode from "./root-node.svelte";

  interface Props {
    id: string;
    nodes: Node[];
    onDrop: (node: N, index: number) => void;
    accept: (node: Node) => node is N;
    showRequired: boolean;
  }

  const {
    id,
    showRequired,
    nodes = $bindable(),
    onDrop,
    accept,
  }: Props = $props();

  const ctx = getBuilderContext();
  const nodeCtx = getNodeContext();
</script>

{#if nodes.length === 0}
  {@const droppable = ctx.createDroppable(nodeCtx, {
    id: `${id}:empty`,
    accept,
    onDrop(node) {
      onDrop(node, 0);
    },
  })}
  <DropZone {droppable}>
    {#snippet placeholder()}
      Drop form elements here
    {/snippet}
  </DropZone>
{:else}
  {#each nodes as node, i (node.id)}
    <DropIndicator
      id={`${id}:before:${node.id}`}
      {accept}
      onDrop={(node) => {
        onDrop(node, i);
      }}
    />
    <Index index={i}>
      <RootNode
        {showRequired}
        bind:node={nodes[i]}
        unmount={() => {
          nodes.splice(i, 1);
        }}
      />
    </Index>
  {/each}
  <DropIndicator
    id={`${id}:after`}
    {accept}
    onDrop={(node) => {
      onDrop(node, nodes.length);
    }}
  />
{/if}
