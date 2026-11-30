import type {
  EnumOption,
  RPath,
  SchemaArrayValue,
  SchemaValue,
} from "#core/index.js";
import type { KeyedArray } from "#lib/keyed-array.svelte.js";
import type { Ref } from "#lib/svelte.svelte.js";
import type { Trie } from "#lib/trie.js";

import type { FieldPath } from "./id.js";

export type Creatable<Result, Options> =
  | ((options: Options) => Result)
  | (() => Result)
  | Result;

export type Update<T> = T | ((data: T) => T);

export type FieldValue = SchemaValue | undefined;

export type FormValue = SchemaValue | undefined;

export type KeyedFieldValues = KeyedArray<number, FieldValue>;

export type KeyedArraysMap = WeakMap<SchemaArrayValue, KeyedFieldValues>;

export type FormValueRef = Ref<FormValue>;

/**
 * A value replaced by a write at `path`.
 */
export interface FormValueChange {
  path: FieldPath;
  /**
   * A snapshot of the value at `path` before the change. Later in-place writes
   * must not alter it.
   */
  oldValue: FieldValue;
  /**
   * Whether `path` had an own value before the change. A `false` value means
   * the change created the entry, so replaying it removes the entry.
   */
  hadOwnValue: boolean;
}

export type PathTrieRef<T> = Ref<Trie<RPath[number], T>>;

/** A `PathTrieRef` that also tracks registered paths for O(1) identity checks. */
export type RegisteredPathTrieRef<T extends object> = PathTrieRef<T> & {
  registered: WeakSet<T>;
};

export type FormEnumOption = EnumOption<SchemaValue> & {
  mappedValue: string;
};

export const DEFAULT_BOOLEAN_ENUM = [true, false];

export function create<R, O>(creatable: Creatable<R, O>, options: O) {
  return typeof creatable === "function"
    ? (creatable as (o: O) => R)(options)
    : creatable;
}
