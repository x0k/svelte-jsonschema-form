<script lang="ts">
  import {
    createForm,
    BasicForm,
    type Schema,
    getValueSnapshot,
  } from "@sjsf/form";
  import { overrideByRecord } from "@sjsf/form/lib/resolver";
  import { onDestroy } from "svelte";

  import * as defaults from "#lib/sjsf/defaults.js";

  import AnimatedArray from "./animated-array.svelte";
  import { createArrayDnd, setArrayDnd } from "./context.svelte";

  const schema = {
    type: "array",
    title: "Array",
    minItems: 4,
    default: ["carp", "trout", "bream"],
    items: {
      type: "string",
      default: "default",
    },
  } as const satisfies Schema;

  const theme = overrideByRecord(defaults.theme, {
    arrayField: AnimatedArray,
  });

  const dnd = createArrayDnd();
  setArrayDnd(dnd);
  onDestroy(() => dnd[Symbol.dispose]());

  const form = createForm({
    ...defaults,
    theme,
    schema,
    uiSchema: {
      "ui:options": {
        orderable: false,
      },
    },
    onSubmit: console.log,
  });
</script>

<BasicForm {form} />

<pre><code>{JSON.stringify(getValueSnapshot(form), null, 2)}</code></pre>
