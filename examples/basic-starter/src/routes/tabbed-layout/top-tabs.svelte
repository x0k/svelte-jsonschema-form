<script lang="ts">
  import {
    BasicForm,
    createForm,
    getValueSnapshot,
    validate,
    type UiSchemaRoot,
  } from "@sjsf/form";
  import { createFocusOnFirstError } from "@sjsf/form/focus-on-first-error";
  import { createFormResolver } from "@sjsf/form/resolvers/compat";

  import * as defaults from "#lib/sjsf/defaults.js";
  import {
    createFocusOnFirstErrorTab,
    Layout,
    schema,
    setTabsContext,
    type TabsContext,
  } from "#lib/tabs/index.js";

  const uiSchema = {
    "ui:components": {
      layout: Layout,
    },
    items: {
      "ui:components": {
        layout: Layout,
      },
    },
  } satisfies UiSchemaRoot;

  const tabsCtx: TabsContext = { current: undefined };
  setTabsContext(tabsCtx);
  const focusOnFirstErrorTab = createFocusOnFirstErrorTab(tabsCtx);

  const form = createForm({
    ...defaults,
    resolver: createFormResolver,
    schema,
    uiSchema,
    onValid: console.log,
  });
  const focusOnFirstError = createFocusOnFirstError({ form });
</script>

<BasicForm
  {form}
  novalidate
  onsubmit={(e) => {
    e.preventDefault();
    void validate(form, {
      onInvalid: focusOnFirstErrorTab(focusOnFirstError(e)),
    });
  }}
/>

<pre>{JSON.stringify(getValueSnapshot(form), null, 2)}</pre>
