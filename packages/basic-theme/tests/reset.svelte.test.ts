import { createFormValidator } from "@sjsf/ajv8-validator";
import {
  getFieldErrors,
  reset,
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

function deferredValidator(
  next: (value: any) => Promise<ValidationResult<any>>
) {
  let calls = 0;
  let resolveFirst: ((result: ValidationResult<any>) => void) | undefined;
  const validator: FormOptions<any>["validator"] = (options) => ({
    ...createFormValidator(options),
    validateFormValueAsync: (_signal, value) => {
      calls++;
      if (calls === 1) {
        return new Promise((resolve) => {
          resolveFirst = resolve;
        });
      }
      return next(value);
    },
  });
  return {
    validator,
    resolveFirst: () => resolveFirst,
  };
}

describe("reset while validating", () => {
  test("a reset discards the running validation result", async () => {
    let resolveValidation:
      | ((result: ValidationResult<any>) => void)
      | undefined;
    const validator: FormOptions<any>["validator"] = (options) => ({
      ...createFormValidator(options),
      validateFormValueAsync: () =>
        new Promise((resolve) => {
          resolveValidation = resolve;
        }),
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

    reset(form, { a: "two" });
    resolveValidation?.({
      value: { a: "one" },
      errors: [{ path: [], message: "stale" }],
    });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(getFieldErrors(form, [])).toEqual([]);
    expect(invalid).toEqual([]);
    unmount();
  });

  test("a call ignored by waitPrevious does not drop the running call's handlers", async () => {
    const { validator, resolveFirst } = deferredValidator((value) =>
      Promise.resolve({ value })
    );
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const valid: any[] = [];
    const { unmount } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        validator,
        onForm,
      },
    });
    void validate(form, {
      onValid: (value) => valid.push(value),
    });
    expect(resolveFirst()).toBeTypeOf("function");

    void validate(form, {
      onValid: (value) => valid.push(value),
    });
    resolveFirst()?.({ value: { a: "one" } });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(valid).toEqual([{ a: "one" }]);
    unmount();
  });

  test("a stale run does not deliver after a newer run completes", async () => {
    const { validator, resolveFirst } = deferredValidator((value) =>
      Promise.resolve({ value })
    );
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const valid: any[] = [];
    const { unmount } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        validator,
        onForm,
      },
    });
    void validate(form, {
      onValid: (value) => valid.push(value),
    });
    expect(resolveFirst()).toBeTypeOf("function");

    reset(form, { a: "two" });
    void validate(form, {
      onValid: (value) => valid.push(value),
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(valid).toEqual([{ a: "two" }]);

    resolveFirst()?.({ value: { a: "one" } });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(valid).toEqual([{ a: "two" }]);
    unmount();
  });

  test("a stale run does not report after a newer run fails", async () => {
    const newError = new Error("new validation failed");
    const { validator, resolveFirst } = deferredValidator(() =>
      Promise.reject(newError)
    );
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const errors: unknown[] = [];
    const { unmount } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        validator,
        onForm,
      },
    });
    void validate(form, {
      onValidationProcessError: (error) => errors.push(error),
    });
    expect(resolveFirst()).toBeTypeOf("function");

    reset(form, { a: "two" });
    void validate(form, {
      onValidationProcessError: (error) => errors.push(error),
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(errors).toEqual([newError]);

    resolveFirst()?.({ value: { a: "one" } });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(errors).toEqual([newError]);
    unmount();
  });
});
