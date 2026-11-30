import { createFormValidator } from "@sjsf/ajv8-validator";
import {
  getFieldErrors,
  validate,
  type FormOptions,
  type FormState,
  type Schema,
  type ValidationResult,
} from "@sjsf/form";
import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-svelte";

import ReseedForm from "./reseed-form.svelte";

const schema: Schema = {
  type: "object",
  properties: { a: { type: "string" } },
};

describe("createForm lifecycle", () => {
  test("destroying the form cancels the running validation", async () => {
    let resolveValidation:
      | ((result: ValidationResult<any>) => void)
      | undefined;
    let signal: AbortSignal | undefined;
    const validator: FormOptions<any>["validator"] = (options) => ({
      ...createFormValidator(options),
      validateFormValueAsync: (s) => {
        signal = s;
        return new Promise((resolve) => {
          resolveValidation = resolve;
        });
      },
    });
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const invalid: ValidationResult<any>[] = [];
    const { unmount } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        validator,
        onForm,
      },
    });
    void validate(form, {
      onInvalid: (result) => invalid.push(result),
    });
    expect(resolveValidation).toBeTypeOf("function");

    await unmount();
    expect(signal?.aborted).toBe(true);

    resolveValidation?.({
      value: { a: "one" },
      errors: [{ path: [], message: "stale" }],
    });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(getFieldErrors(form, [])).toEqual([]);
    expect(invalid).toEqual([]);
  });
});
