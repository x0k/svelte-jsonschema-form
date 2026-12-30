<script lang="ts" module>
  import type * as Tabs from "svelte-tiler/tiles/tabs.svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import Grip from "./grip.svelte";

  export { gripHeader };
</script>

{#snippet gripHeader(
  props: HTMLAttributes<HTMLElement>,
  tile: Tabs.Tile,
  index: number
)}
  <div {...props}>
    <Grip />
    {tile.titles[index]}
  </div>
{/snippet}
