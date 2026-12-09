<script lang="ts" module>
  import "#fields/extra-components/title.js";
  import "#fields/extra-components/label.js";
  import "#fields/extra-components/description.js";
  import "#fields/extra-components/errors-list.js";
  import "#fields/extra-components/help.js";
  import "./field-layouts.js";

  const templateType = "fieldTemplate";
</script>

<script lang="ts">
  import {
    getCaptionComponentType,
    getComponent,
    getFormContext,
    getTemplateProps,
    type ComponentProps,
  } from "#form/index.js";

  const {
    children,
    config,
    errors,
    action,
    fieldType,
  }: ComponentProps[typeof templateType] = $props();

  const ctx = getFormContext();

  const Layout = $derived(getComponent(ctx, "layout", config));
  const Caption = $derived(
    getComponent(ctx, getCaptionComponentType(ctx, config, fieldType), config)
  );
  const Description = $derived(getComponent(ctx, "description", config));
  const ErrorsList = $derived(getComponent(ctx, "errorsList", config));
  const Help = $derived(getComponent(ctx, "help", config));

  const { showMeta, title, description, help } = $derived(
    getTemplateProps(ctx, config, fieldType)
  );
</script>

<Layout type="field" {config} {errors}>
  {#if showMeta}
    <Layout type="field-meta" {config} {errors}>
      {#if title}
        <Layout type="field-title-row" {config} {errors}>
          <Caption {templateType} {title} {config} {errors} />
          {@render action?.()}
        </Layout>
      {/if}
      {#if description}
        <Description {templateType} {description} {config} {errors} />
      {/if}
    </Layout>
  {/if}
  <Layout type="field-content" {config} {errors}>
    {@render children()}
  </Layout>
  {#if errors.length > 0}
    <ErrorsList {errors} {config} />
  {/if}
  {#if help}
    <Help {help} {config} {errors} />
  {/if}
</Layout>
