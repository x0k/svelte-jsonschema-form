import { untrack } from "svelte";

import { InitializationError } from "#lib/task.svelte.js";

import { FORM_VALIDATION_REQUEST } from "../internals.js";
import type { FailureValidationResult } from "../validator.js";
import type { FormState } from "./state.js";
import { getValueSnapshot } from "./value.svelte.js";

export interface ValidateHandlers<T, E> {
  onValid?: (value: T) => void;
  onInvalid?: (result: FailureValidationResult) => void;
  onValidationProcessError?: (error: E) => void;
}

/**
 * Cancels in-flight form validation and field validation.
 *
 * @command
 */
export function cancelValidation<T>(form: FormState<T>): void {
  untrack(() => {
    form[FORM_VALIDATION_REQUEST] = undefined;
    form.validation.clear();
    form.fieldsValidation.clear();
  });
}

/**
 * Runs form validation and updates the form errors.
 *
 * @command
 */
export function validate<T>(
  form: FormState<T>,
  handlers: ValidateHandlers<T, unknown> = {}
): void {
  untrack(() => {
    const task = form.validation;
    const previousRequest = form[FORM_VALIDATION_REQUEST];
    const request = task.runAsync(getValueSnapshot(form));
    form[FORM_VALIDATION_REQUEST] = request;
    void request.then(
      (result) => {
        if (form[FORM_VALIDATION_REQUEST] !== request) {
          return;
        }
        form[FORM_VALIDATION_REQUEST] = undefined;
        if (form.validation !== task) {
          return;
        }
        if (result.errors) {
          handlers.onInvalid?.(result);
        } else {
          handlers.onValid?.(result.value);
        }
      },
      (error) => {
        if (error instanceof InitializationError) {
          if (
            form.validation === task &&
            form[FORM_VALIDATION_REQUEST] === request
          ) {
            form[FORM_VALIDATION_REQUEST] = previousRequest;
          }
          return;
        }
        if (form[FORM_VALIDATION_REQUEST] !== request) {
          return;
        }
        form[FORM_VALIDATION_REQUEST] = undefined;
        if (form.validation !== task) {
          return;
        }
        handlers.onValidationProcessError?.(error);
      }
    );
  });
}
