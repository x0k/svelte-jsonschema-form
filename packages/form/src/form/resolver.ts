import { getSimpleSchemaType } from "#core/index.js";

import type { Config } from "./config.js";
import type { FieldType, FoundationalFieldType } from "./fields.js";
import type { CompatibleComponentType, FieldValue } from "./main.js";
import { retrieveUiOption, type FormState } from "./state/index.js";

interface FormUiResolver {
  getCaptionComponentType(
    config: Config,
    fieldType: FieldType
  ): CompatibleComponentType<"title"> | CompatibleComponentType<"label">;

  getTemplateProps(
    config: Config,
    fieldType: FieldType,
    value: () => FieldValue
  ): {
    showMeta: boolean;
    title: string;
    description: string;
    help: string;
  };
}

/**
 * The form's field type resolver: decides which foundational field renders a
 * config.
 */
export interface FormResolver extends FormUiResolver {
  /**
   * Returns the foundational field type for `config`.
   */
  getFieldType(config: Config): FoundationalFieldType;
}

type FieldsMeta = {
  [f in FieldType]?: <T>(ctx: FormState<T>, config: Config) => boolean;
};

export interface FormUIResolverOptions {
  labeledFields?: FieldType[];
  untitledFields?: FieldType[];
  fieldsMeta?: FieldsMeta;
}

export const DEFAULT_LABELED_FIELDS = [
  "stringField",
  "numberField",
] as const satisfies FieldType[];

export const DEFAULT_UNTITLED_FIELDS = [
  "booleanField",
] as const satisfies FieldType[];

export const DEFAULT_FIELDS_META = {
  anyOfField: (_, { schema: { anyOf: _1, ...rest } }) =>
    getSimpleSchemaType(rest) !== "object",
  oneOfField: (_, { schema: { oneOf: _1, ...rest } }) =>
    getSimpleSchemaType(rest) !== "object",
} as const satisfies FieldsMeta;

export function createResolverBase<T>(
  ctx: FormState<T>,
  {
    labeledFields = DEFAULT_LABELED_FIELDS,
    untitledFields = DEFAULT_UNTITLED_FIELDS,
    fieldsMeta = DEFAULT_FIELDS_META,
  }: FormUIResolverOptions = {}
): FormUiResolver {
  const labeledFieldsSet = new Set(labeledFields);
  const untitledFieldsSet = new Set(untitledFields);
  return {
    getCaptionComponentType(config, fieldType) {
      return (retrieveUiOption(ctx, config, "useLabel") ??
        labeledFieldsSet.has(fieldType))
        ? "label"
        : "title";
    },
    getTemplateProps(config, fieldType, value) {
      const title = config.title;
      const hideTitle = retrieveUiOption(ctx, config, "hideTitle");
      const description =
        retrieveUiOption(ctx, config, "description") ??
        config.schema.description ??
        "";
      const help = retrieveUiOption(ctx, config, "help") ?? "";
      return {
        showMeta:
          (fieldsMeta[fieldType]?.(ctx, config) ?? true) &&
          (untitledFieldsSet.has(fieldType)
            ? hideTitle === false
            : hideTitle !== true) &&
          Boolean(title || description),
        title,
        description,
        help,
      };
    },
  };
}
