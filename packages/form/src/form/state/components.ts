import type { Resolved } from "#lib/resolver.js";

import type {
  CompatibleComponentDefinitions,
  FoundationalComponentType,
} from "../components.js";
import type { Config } from "../config.js";
import { createMessage } from "../error-message.svelte";
import type { FieldType } from "../fields.js";
import { FORM_RESOLVER, FORM_THEME, FORM_TRANSLATE } from "../internals.js";
import type { FormState } from "./state.js";

/**
 * @query
 */
export function getComponent<FT, T extends FoundationalComponentType>(
  ctx: FormState<FT>,
  type: T,
  config: Config
): Resolved<T, CompatibleComponentDefinitions> {
  const component = config.uiSchema["ui:components"]?.[type];
  switch (typeof component) {
    case "undefined":
      return (ctx[FORM_THEME](type, config) ??
        createMessage(
          ctx[FORM_TRANSLATE]("component-not-found", { type })
        )) as Resolved<T, CompatibleComponentDefinitions>;
    case "string":
      return (ctx[FORM_THEME](component as T, config) ??
        createMessage(
          ctx[FORM_TRANSLATE]("component-not-found", {
            // @ts-expect-error ts cannot infer type properly by some reason
            type: component as string,
          })
        )) as Resolved<T, CompatibleComponentDefinitions>;
    default:
      return component as Resolved<T, CompatibleComponentDefinitions>;
  }
}

/**
 * @query
 */
export function getFieldComponent<T>(ctx: FormState<T>, config: Config) {
  return getComponent(ctx, ctx[FORM_RESOLVER].getFieldType(config), config);
}

/**
 * @query
 */
export function getTemplateProps<T>(
  ctx: FormState<T>,
  config: Config,
  fieldType: FieldType
) {
  return ctx[FORM_RESOLVER].getTemplateProps(config, fieldType);
}

/**
 * @query
 */
export function getCaptionComponentType<T>(
  ctx: FormState<T>,
  config: Config,
  fieldType: FieldType
) {
  return ctx[FORM_RESOLVER].getCaptionComponentType(config, fieldType);
}
