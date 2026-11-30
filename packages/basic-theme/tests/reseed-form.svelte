<script lang="ts">
  import {
    BasicForm,
    createForm,
    type FormOptions,
    type FormState,
    type Schema,
  } from "@sjsf/form";

  import { defaults } from "./helpers.js";

  let {
    schema,
    initialValue,
    initialErrors,
    validator,
    onForm,
  }: {
    schema: Schema;
    initialValue: FormOptions<any>["initialValue"];
    initialErrors?: FormOptions<any>["initialErrors"];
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
    get initialErrors() {
      return initialErrors;
    },
  });
  $effect(() => {
    onForm(form);
  });
</script>

<BasicForm {form} />
