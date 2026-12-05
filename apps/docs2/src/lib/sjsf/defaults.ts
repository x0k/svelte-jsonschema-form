export { createFormResolver as resolver } from "@sjsf/form/resolvers/basic";
export { defaultFormValueHandler as valueHandler } from "@sjsf/form/value-handlers/default";
import "@sjsf/form/fields/extra/enum-include";
import "@sjsf/form/fields/extra/multi-enum-include";
import "@sjsf/form/fields/extra/file-include";
import "@sjsf/form/fields/extra/unknown-native-file-include";

export { theme } from "@sjsf/basic-theme";
import "@sjsf/basic-theme/extra-widgets/textarea-include";
import "@sjsf/basic-theme/extra-widgets/file-include";
import "@sjsf/basic-theme/extra-widgets/checkboxes-include";

export { createFormIdBuilder as idBuilder } from "@sjsf/form/id-builders/modern";

import { addFormComponents, createFormValidator } from "@sjsf/ajv8-validator";
import type { ValidatorFactoryOptions } from "@sjsf/form";
import addFormats from "ajv-formats";

export { createFormMerger as merger } from "@sjsf/form/mergers/modern";
export { createLogger as logger } from "@sjsf/form/loggers/once";

export { translation } from "@sjsf/form/translations/en";

export function validator<T>(options: ValidatorFactoryOptions) {
  return createFormValidator<T>({
    ...options,
    ajvPlugins: (ajv) => addFormats(addFormComponents(ajv)),
  });
}
