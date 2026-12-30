<script lang="ts">
  import { BasicForm, createForm, type Schema } from "@sjsf/form";
  import {
    createDnd,
    createDraggable,
    drag,
    dragAndDrop,
    dragHandle,
    drop,
    isDragged,
    isOver,
    itemType,
    resolveTarget,
  } from "@x0k/svelte-dnd";
  import * as domPlatform from "@x0k/svelte-dnd/platforms/dom/core";
  import { prepareGhostClone } from "@x0k/svelte-dnd/platforms/dom/ghost";
  import { layoutRectOf } from "@x0k/svelte-dnd/platforms/dom/layout";
  import { ghost } from "@x0k/svelte-dnd/plugins/ghost";
  import {
    clickSuppression,
    pointerSensor,
    selectionLock,
    touchPointer,
  } from "@x0k/svelte-dnd/plugins/pointer-sensor";
  import {
    createSortableList,
    moveBehavior,
    sortableConfig,
  } from "@x0k/svelte-dnd/sortable";
  import { onDestroy } from "svelte";
  import { flip } from "svelte/animate";

  import * as defaults from "#lib/sjsf/defaults.js";

  type FieldType = "text" | "number" | "checkbox";

  interface Field {
    id: string;
    name: string;
    title: string;
    type: FieldType;
  }

  interface PaletteItem {
    id: string;
    kind: "palette";
    fieldType: FieldType;
    label: string;
  }

  type BuilderData = Field | PaletteItem;

  const FIELD_LABELS: Record<FieldType, string> = {
    text: "Text",
    number: "Number",
    checkbox: "Checkbox",
  };

  function isPalette(item: BuilderData): item is PaletteItem {
    return "kind" in item && item.kind === "palette";
  }

  const dnd = createDnd({
    platform: {
      ...domPlatform,
      layoutRectOf,
      prepareGhostClone,
    },
    resolveTarget,
    itemType: itemType<BuilderData>(),
    plugins: [
      pointerSensor({
        clickSuppression: clickSuppression(),
        touch: touchPointer(),
        lockSelection: selectionLock(),
      }),
      ghost(),
    ],
  });

  let nextFieldId = 0;
  function createField(type: FieldType): Field {
    const id = ++nextFieldId;
    const label = FIELD_LABELS[type];
    return {
      id: `field-${id}`,
      name: `field_${id}`,
      title: `${label} ${id}`,
      type,
    };
  }

  let fields = $state<Field[]>([createField("text"), createField("number")]);

  const paletteItems = (Object.keys(FIELD_LABELS) as FieldType[]).map(
    (fieldType) => {
      const item: PaletteItem = {
        id: `palette-${fieldType}`,
        kind: "palette",
        fieldType,
        label: FIELD_LABELS[fieldType],
      };
      return {
        ...item,
        draggable: createDraggable(dnd, {
          id: item.id,
          data: () => item,
        }),
      };
    }
  );

  const paletteDrag = $derived(
    paletteItems.find((item) => isDragged(item.draggable))
  );

  const sortable = createSortableList(
    dnd,
    sortableConfig<BuilderData, BuilderData>({
      items: () => fields,
      onEvent: moveBehavior({
        onMove({ item, from, to }) {
          if (from) {
            if (isPalette(item)) return;
            fields.splice(from.index, 1);
            if (to) {
              fields.splice(to.index, 0, item);
            }
            return;
          }
          if (!to || !isPalette(item)) return;
          fields.splice(to.index, 0, createField(item.fieldType));
        },
      }),
    })
  );

  const emptyGap = sortable.gap("", 0);

  onDestroy(() => {
    sortable[Symbol.dispose]();
    dnd[Symbol.dispose]();
  });

  function fieldSchema(field: Field): Schema {
    switch (field.type) {
      case "text":
        return { type: "string", title: field.title };
      case "number":
        return { type: "number", title: field.title };
      case "checkbox":
        return { type: "boolean", title: field.title };
    }
  }

  const schema = $derived<Schema>({
    type: "object",
    title: "Built form",
    properties: Object.fromEntries(
      fields.map((field) => [field.name, fieldSchema(field)])
    ),
  });

  const form = createForm({
    ...defaults,
    get schema() {
      return schema;
    },
    onSubmit: console.log,
  });
</script>

<div class="builder">
  <section>
    <h2>Palette</h2>
    <p>Drag a field into the form.</p>
    {#each paletteItems as item (item.id)}
      <div
        class={{ "palette-item": true, dragged: isDragged(item.draggable) }}
        {@attach drag(item.draggable)}
      >
        {item.label}
      </div>
    {/each}
  </section>

  <section>
    <h2>Fields</h2>
    <div class="fields">
      {#if fields.length === 0}
        <div class="empty-gap" {@attach drop(emptyGap)}>
          {#if paletteDrag && isOver(emptyGap)}
            <div class="placeholder" aria-hidden="true">
              {paletteDrag.label}
            </div>
          {:else}
            <p>Drag a field here to start</p>
          {/if}
        </div>
      {:else}
        {#each fields as field, index (field.id)}
          {const entities = $derived(sortable.item(field))}
          {const edge = $derived(sortable.edge(field))}
          <div
            class={{
              field: true,
              dragged: isDragged(entities.draggable),
              "edge-before": paletteDrag !== undefined && edge === "before",
              "edge-after": paletteDrag !== undefined && edge === "after",
            }}
            {@attach dragAndDrop(entities)}
            animate:flip={{ duration: 200 }}
          >
            <span
              class="handle"
              aria-hidden="true"
              {@attach dragHandle(entities.draggable)}>⠿</span
            >
            <small>{FIELD_LABELS[field.type]}</small>
            <input
              class="field-title"
              aria-label="Field title"
              bind:value={field.title}
            />
            <button
              type="button"
              aria-label={`Remove ${field.title}`}
              onclick={() => fields.splice(index, 1)}
            >
              ×
            </button>
          </div>
        {/each}
      {/if}
    </div>
  </section>

  <section>
    <h2>Preview</h2>
    <BasicForm {form} />
  </section>
</div>

<style>
  .builder {
    display: grid;
    grid-template-columns: 8rem 1fr 1fr;
    gap: 1rem;
    align-items: start;
  }

  .palette-item,
  .field {
    border: 1px solid;
    border-radius: 0.25rem;
    padding: 0.5rem;
    background: Canvas;
    color: CanvasText;
  }

  .palette-item {
    margin-bottom: 0.5rem;
  }

  .palette-item,
  .handle {
    cursor: grab;
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-height: 3rem;
    border: 1px dashed;
    border-radius: 0.25rem;
    padding: 0.5rem;
  }

  .fields p {
    margin: 0;
    opacity: 0.7;
  }

  .field {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .field.edge-before::before,
  .field.edge-after::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    height: 0.5rem;
    background: linear-gradient(currentColor, currentColor) center / 100% 2px
      no-repeat;
    opacity: 0.75;
    pointer-events: none;
  }

  .field.edge-before::before {
    top: calc(-0.5rem - 1px);
  }

  .field.edge-after::after {
    top: calc(100% + 1px);
  }

  .empty-gap {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 2rem;
  }

  .placeholder {
    border: 1px dashed;
    border-radius: 0.25rem;
    padding: 0.5rem;
    text-align: center;
    opacity: 0.7;
  }

  .dragged {
    opacity: 0.4;
  }

  .field-title {
    flex: 1;
    min-width: 0;
  }
</style>
