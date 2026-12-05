import {
  getSimpleSchemaType,
  getXxxOfKey,
  isFixedItemsSchema,
  isUnionSchema,
} from "#core/index.js";

import type { FormResolver } from "../resolver.js";
import { isCycleRef, type FormState } from "../state/index.js";

export function createFormResolver<T>(formState: FormState<T>): FormResolver {
  return {
    getFieldType(config) {
      const { schema } = config;
      if (isCycleRef(formState, config)) {
        return "expandField";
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
        return isFixedItemsSchema(schema) ? "tupleField" : "arrayField";
      }
      return `${type}Field`;
    },
  };
}
