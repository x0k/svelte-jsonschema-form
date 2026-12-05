import {
  getSimpleSchemaType,
  getXxxOfKey,
  isFilesArraySchema,
  isFileSchema,
  isFixedItemsSchema,
  isMultiSelectSchema,
  isSelectSchema,
  isUnionSchema,
} from "#core/index.js";

import type { FormResolver } from "../resolver.js";
import {
  isCycleRef,
  retrieveUiOption,
  type FormState,
} from "../state/index.js";
import "../extra-fields/enum.js";
import "../extra-fields/multi-enum.js";
import "../extra-fields/file.js";
import "../extra-fields/files.js";

export function createFormResolver<T>(formState: FormState<T>): FormResolver {
  return {
    getFieldType(config) {
      const { schema } = config;
      if (isCycleRef(formState, config)) {
        return "expandField";
      }
      if (isSelectSchema(formState, schema)) {
        return "enumField";
      }
      if (isUnionSchema(schema)) {
        return "unionField";
      }
      const xxxOfKey = getXxxOfKey(schema);
      if (xxxOfKey !== undefined) {
        return `${xxxOfKey}Field`;
      }
      const type = getSimpleSchemaType(schema);
      if (type === "array") {
        if (isMultiSelectSchema(formState, schema)) {
          return "multiEnumField";
        }
        if (isFixedItemsSchema(schema)) {
          return "tupleField";
        }
        if (
          isFilesArraySchema(formState, schema) &&
          retrieveUiOption(formState, config, "orderable") !== true
        ) {
          return "filesField";
        }
        return "arrayField";
      }
      if (isFileSchema(schema)) {
        return "fileField";
      }
      return `${type}Field`;
    },
  };
}
