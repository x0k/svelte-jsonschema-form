import { createFormValidator } from "@sjsf/ajv8-validator";
import {
  BasicForm,
  createForm,
  getValueSnapshot,
  DEFAULT_ID_PREFIX,
  type FormOptions,
} from "@sjsf/form";
import { createFormIdBuilder } from "@sjsf/form/id-builders/modern";
import { logger } from "@sjsf/form/loggers/noop";
import { createFormMerger } from "@sjsf/form/mergers/modern";
import { createFormResolver } from "@sjsf/form/resolvers/basic";
import "@sjsf/form/fields/extra/enum-include";
import "@sjsf/form/fields/extra/multi-enum-include";
import "@sjsf/form/templates/extra/optional-object-include";
import "@sjsf/form/templates/extra/optional-field-include";
import "@sjsf/form/templates/extra/optional-array-include";
import "@sjsf/form/templates/extra/optional-multi-field-include";
import { translation } from "@sjsf/form/translations/en";
import { defaultFormValueHandler } from "@sjsf/form/value-handlers/default";
import type { HTMLFormAttributes } from "svelte/elements";
import { expect } from "vitest";
import { render } from "vitest-browser-svelte";

import { theme } from "../src/index.js";
import "../src/specs.js";

export const defaults = {
  theme,
  translation,
  resolver: createFormResolver,
  validator: createFormValidator,
  merger: createFormMerger,
  valueHandler: defaultFormValueHandler,
  logger,
  idBuilder: createFormIdBuilder({ idPrefix: DEFAULT_ID_PREFIX }),
};

export async function renderFieldForm(
  options: Partial<Omit<FormOptions<any>, "theme">> &
    Pick<FormOptions<any>, "schema">,
  formAttributes?: HTMLFormAttributes
) {
  const target = document.body.appendChild(document.createElement("div"));
  const form = createForm({
    ...defaults,
    ...options,
  });
  await render(BasicForm, {
    target,
    props: { form, ...formAttributes },
  });
  return { form };
}

export function expectValue(
  form: ReturnType<typeof createForm>,
  expected: unknown
) {
  expect(getValueSnapshot(form)).toEqual(expected);
}
