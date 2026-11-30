import type { SchemaArrayValue } from "#core/index.js";
import { SimpleKeyedArray } from "#lib/keyed-array.svelte.js";
import { getOrInsertComputed } from "#lib/map.js";
import { isObject } from "#lib/object.js";

import type { FieldPath } from "./id.js";
import type {
  FieldValue,
  FormValue,
  FormValueChange,
  FormValueRef,
  KeyedArraysMap,
  KeyedFieldValues,
} from "./model.js";
import {
  getValueAtPath,
  hasOwnValueAtPath,
  updateValueAtPath,
  writeValueAtPath,
} from "./value-path.js";

/**
 * The form value state. `get` reads the current value reactively; the value
 * commands write through the remaining methods.
 */
export interface FormValueStore {
  get(): FormValue;
  /**
   * Replaces the whole value as-is. Schema defaults are not merged here;
   * `reset` is the command that merges them.
   */
  replace(value: FormValue): void;
  setAtPath(path: FieldPath, value: FieldValue): void;
  updateAtPath<V extends FieldValue = FieldValue>(
    path: FieldPath,
    update: (value: V) => V
  ): void;
  updateArrayAtPath(
    path: FieldPath,
    update: (array: KeyedFieldValues, length: number) => void
  ): void;
}

/**
 * A write to the form value: a change at a path, or a replacement of the whole
 * value.
 */
export type FormValueWrite =
  | { kind: "change"; change: FormValueChange }
  | { kind: "replace" };

export interface FormValueStoreOptions {
  valueRef: FormValueRef;
  keyedArrays: KeyedArraysMap;
  /**
   * Copies a value before an in-place update, so the recorded previous value
   * stays intact. The form passes its value handler's implementation.
   */
  copyForChange: (value: FieldValue) => FieldValue;
  /**
   * Called after a successful write, once the store holds the written value.
   */
  onWrite: (write: FormValueWrite) => void;
}

export function createFormValueStore({
  valueRef,
  keyedArrays,
  copyForChange,
  onWrite,
}: FormValueStoreOptions): FormValueStore {
  let lastKey = Number.MIN_SAFE_INTEGER;

  function getKeyedArray(array: SchemaArrayValue): KeyedFieldValues {
    return getOrInsertComputed(
      keyedArrays,
      array,
      (value) => new SimpleKeyedArray(value, () => lastKey++)
    );
  }

  return {
    get() {
      return valueRef.current;
    },
    replace(value) {
      valueRef.current = value;
      onWrite({ kind: "replace" });
    },
    setAtPath(path, value) {
      const current = valueRef.current;
      const oldValue = getValueAtPath(current, path);
      const change: FormValueChange | undefined = Object.is(oldValue, value)
        ? undefined
        : {
            path,
            oldValue: copyForChange(oldValue),
            hadOwnValue: hasOwnValueAtPath(current, path),
          };
      const next = writeValueAtPath(current, path, value);
      // Non-root writes mutate the current value in place through Svelte's
      // proxy, so reassigning the same root would only invalidate root readers.
      if (next !== current) {
        valueRef.current = next;
      }
      if (change !== undefined) {
        onWrite({ kind: "change", change });
      }
    },
    updateAtPath<V extends FieldValue = FieldValue>(
      path: FieldPath,
      update: (value: V) => V
    ) {
      const current = valueRef.current;
      const hadOwnValue = hasOwnValueAtPath(current, path);
      const previous = getValueAtPath(current, path);
      // The callback may mutate the value in place, so the snapshot has to be
      // taken before it runs.
      const oldValue = copyForChange(previous);
      const next = updateValueAtPath(current, path, update);
      // A write can mutate the current value in place through Svelte's proxy,
      // so reassigning the same root would only invalidate root readers.
      if (next !== current) {
        valueRef.current = next;
      }
      // A callback over a primitive cannot have changed it in place, so an
      // unchanged result is a no-op, like the other two commands.
      if (
        isObject(previous) ||
        !Object.is(previous, getValueAtPath(next, path))
      ) {
        onWrite({ kind: "change", change: { path, oldValue, hadOwnValue } });
      }
    },
    updateArrayAtPath(path, update) {
      const current = getValueAtPath(valueRef.current, path);
      const hadOwnValue = hasOwnValueAtPath(valueRef.current, path);
      if (current === undefined || current === null) {
        const next: SchemaArrayValue = [];
        update(getKeyedArray(next), next.length);
        if (next.length > 0) {
          const written = writeValueAtPath(valueRef.current, path, next);
          valueRef.current = written;
          onWrite({
            kind: "change",
            change: { path, oldValue: current, hadOwnValue },
          });
        }
        return;
      }
      if (!Array.isArray(current)) {
        throw new Error(
          `Cannot update a non-array value at path "${path.join(".")}"`
        );
      }
      const before = current.slice();
      // The callback can mutate any item in place, so the value recorded for
      // the change has to be copied before it runs.
      const oldValue = copyForChange(current);
      update(getKeyedArray(current), current.length);
      if (
        current.length !== before.length ||
        current.some((value, index) => value !== before[index])
      ) {
        onWrite({ kind: "change", change: { path, oldValue, hadOwnValue } });
      }
    },
  };
}
