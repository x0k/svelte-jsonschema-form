import { createFormValidator } from "@sjsf/ajv8-validator";
import {
  FIELD_CHANGED,
  createForm,
  getFieldErrors,
  getValue,
  hasFieldState,
  setFieldState,
  updateErrors,
  validate,
  type FormOptions,
  type FormState,
  type Schema,
  type ValidationResult,
} from "@sjsf/form";
import { flushSync } from "svelte";
import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-svelte";

import { defaults } from "./helpers.js";
import ReseedForm from "./reseed-form.svelte";

const schema: Schema = {
  type: "object",
  properties: { a: { type: "string" } },
};

describe("reactive initialValue", () => {
  test("a reseed drops the errors of the replaced value", async () => {
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const { rerender } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        onForm,
      },
    });
    updateErrors(form, [
      { path: [], message: "root bad" },
      { path: ["a"], message: "a bad" },
    ]);
    expect(getFieldErrors(form, ["a"])).toEqual(["a bad"]);

    await rerender({ schema, initialValue: { a: "two" }, onForm });

    expect(getFieldErrors(form, ["a"])).toEqual([]);
    expect(getFieldErrors(form, [])).toEqual([]);
  });

  test("a reseed reapplies initialErrors", async () => {
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const initialErrors = [{ path: ["a"], message: "a bad" }];
    const { rerender } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        initialErrors,
        onForm,
      },
    });
    expect(getFieldErrors(form, ["a"])).toEqual(["a bad"]);

    await rerender({
      schema,
      initialValue: { a: "two" },
      initialErrors,
      onForm,
    });

    expect(getFieldErrors(form, ["a"])).toEqual(["a bad"]);
  });

  test("a reseed cancels the running validation", async () => {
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
    const { rerender } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        validator,
        onForm,
      },
    });
    void validate(form);
    expect(form.validation.status).toBe("processing");

    await rerender({
      schema,
      initialValue: { a: "two" },
      validator,
      onForm,
    });

    expect(form.validation.status).toBe("idle");
    resolveValidation?.({ value: { a: "two" } });
  });

  test("a validation result arriving after a reseed is discarded", async () => {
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
    const { rerender } = await render(ReseedForm, {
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

    await rerender({
      schema,
      initialValue: { a: "two" },
      validator,
      onForm,
    });

    // Do not read `form.validation` here: the abort that cancels the running
    // task is lazy, so a stale result has to be discarded without it.
    resolveValidation?.({
      value: { a: "two" },
      errors: [{ path: [], message: "stale" }],
    });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(getFieldErrors(form, [])).toEqual([]);
    expect(invalid).toEqual([]);
  });

  test("a reseed clears the field state", async () => {
    let form!: FormState<any>;
    const onForm = (f: FormState<any>) => {
      form = f;
    };
    const { rerender } = await render(ReseedForm, {
      props: {
        schema,
        initialValue: { a: "one" },
        onForm,
      },
    });
    setFieldState(form, ["a"], FIELD_CHANGED);
    expect(hasFieldState(form, ["a"], FIELD_CHANGED)).toBe(true);

    await rerender({ schema, initialValue: { a: "two" }, onForm });

    expect(hasFieldState(form, ["a"], FIELD_CHANGED)).toBe(false);
  });

  test("losing the last reader does not reseed the form", () => {
    const form = createForm({
      ...defaults,
      schema,
      initialValue: { a: "one" },
    });
    updateErrors(form, [{ path: ["a"], message: "a bad" }]);
    let show = $state(true);
    const stop = $effect.root(() => {
      $effect(() => {
        if (show) {
          getValue(form);
        }
      });
    });
    flushSync();
    expect(getFieldErrors(form, ["a"])).toEqual(["a bad"]);

    show = false;
    flushSync();

    expect(getFieldErrors(form, ["a"])).toEqual(["a bad"]);
    stop();
  });
});
