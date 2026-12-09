import type { Snippet } from "svelte";

import type { SchemaValue } from "#core/index.js";
import type {
  ComponentProps,
  ComponentType,
  Config,
  FieldErrors,
  FieldType,
  FoundationalComponentType,
} from "#form/index.js";

export interface TemplateCommonProps<V extends SchemaValue> {
  type: "template";
  fieldType: FieldType;
  value: V | null | undefined;
  config: Config;
  errors: FieldErrors;
  children: Snippet;
}

export type TemplateType = keyof {
  [
    T in ComponentType as ComponentProps[T] extends TemplateCommonProps<any>
      ? T
      : never
  ]: T;
};

declare module "../form/index.js" {
  interface FoundationalComponents {
    fieldTemplate: {};
  }
  interface ComponentProps {
    fieldTemplate: TemplateCommonProps<SchemaValue> & {
      widgetType: FoundationalComponentType;
      action?: Snippet;
    };
  }

  interface ComponentBindings {
    fieldTemplate: "";
  }
}
