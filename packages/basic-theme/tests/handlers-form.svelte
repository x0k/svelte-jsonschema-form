<script lang="ts">
  import {
    createForm,
    handlers,
    type FormOptions,
    type FormState,
    type Schema,
  } from "@sjsf/form";

  import { defaults } from "./helpers.js";

  let {
    schema,
    initialValue,
    validator,
    onForm,
  }: {
    schema: Schema;
    initialValue: FormOptions<any>["initialValue"];
    validator?: FormOptions<any>["validator"];
    onForm: (form: FormState<any>) => void;
  } = $props();

  const form = createForm({
    ...defaults,
    get validator() {
      return validator ?? defaults.validator;
    },
    get schema() {
      return schema;
    },
    get initialValue() {
      return initialValue;
    },
  });
  $effect(() => {
    onForm(form);
  });
</script>

<form novalidate {@attach handlers(form)}></form>
