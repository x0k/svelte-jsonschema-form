<script lang="ts">
  import {
    getComponent,
    getFormContext,
    type ComponentProps,
    Text,
    retrieveUiOption,
    retrieveTranslate,
    createKeyedArrayDeriver,
  } from "@sjsf/form";
  import {
    createArrayContext,
    setArrayContext,
  } from "@sjsf/form/fields/array/context.svelte";
  import { VirtualKeyedArray } from "@sjsf/form/fields/array/virtual-keyed-array";
  import { SimpleKeyedArray } from "@sjsf/form/lib/keyed-array.svelte";
  import { dragAndDrop, dragHandle, isDragged } from "@x0k/svelte-dnd";
  import {
    createSortableList,
    moveBehavior,
    sortableConfig,
  } from "@x0k/svelte-dnd/sortable";
  import { onDestroy } from "svelte";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";

  import { getArrayDnd } from "./context.svelte";

  let {
    value = $bindable(),
    config,
    uiOption,
    translate,
  }: ComponentProps["arrayField"] = $props();

  const ctx = getFormContext();
  const arrayCtx = createArrayContext({
    ctx,
    config: () => config,
    value: () => value,
    keyedArray: createKeyedArrayDeriver(
      ctx,
      () => value,
      () => new VirtualKeyedArray((v) => (value = v)),
      (v, g) => new SimpleKeyedArray(v, g)
    ),
  });
  setArrayContext(arrayCtx);

  const ArrayItem = $derived(getComponent(ctx, "arrayItemField", config));
  const Template = $derived(getComponent(ctx, "arrayTemplate", config));
  const Button = $derived(getComponent(ctx, "button", config));

  const dnd = getArrayDnd();
  const prefix = $derived(config.path.join("."));
  const sortable = createSortableList(
    dnd,
    sortableConfig({
      key: (_, index) => `${prefix}:${arrayCtx.key(index)}`,
      items: () => value ?? [],
      onEvent: moveBehavior({
        onMove({ from, to }) {
          if (!from || !to || from.index === to.index) return;
          let index = from.index;
          while (index > to.index) {
            arrayCtx.moveItemUp(index);
            index--;
          }
          while (index < to.index) {
            arrayCtx.moveItemDown(index);
            index++;
          }
        },
      }),
    })
  );

  onDestroy(() => {
    sortable[Symbol.dispose]();
  });
</script>

{#snippet addButton()}
  <Button
    errors={arrayCtx.errors()}
    {config}
    disabled={false}
    type="array-item-add"
    onclick={arrayCtx.pushItem}
  >
    <Text {config} id="add-array-item" {translate} />
  </Button>
{/snippet}
<Template
  type="template"
  errors={arrayCtx.errors()}
  {config}
  {value}
  {uiOption}
  addButton={arrayCtx.canAdd() ? addButton : undefined}
>
  <div class="items">
    {#each value ?? [] as _, index (arrayCtx.key(index))}
      {const cfg = $derived(arrayCtx.itemConfig(config, value?.[index], index))}
      {const entities = $derived(sortable.itemAt("", index))}
      <div
        class={{ item: true, dragged: isDragged(entities.draggable) }}
        animate:flip={{ duration: 200 }}
        transition:fade
        {@attach dragAndDrop(entities)}
      >
        <span
          class="handle"
          aria-hidden="true"
          {@attach dragHandle(entities.draggable)}>⠿</span
        >
        <div class="body">
          <ArrayItem
            type="field"
            {index}
            config={cfg}
            bind:value={() => value?.[index], (v) => arrayCtx.set(index, v)}
            uiOption={(opt) => retrieveUiOption(ctx, cfg, opt)}
            translate={retrieveTranslate(ctx, cfg)}
          />
        </div>
      </div>
    {/each}
  </div>
</Template>

<style>
  .items {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .item {
    display: flex;
    align-items: start;
    gap: 0.5rem;
    background: Canvas;
    color: CanvasText;
  }

  .handle {
    cursor: grab;
    user-select: none;
  }

  .body {
    flex: 1;
    min-width: 0;
  }

  .dragged {
    opacity: 0.4;
  }
</style>
