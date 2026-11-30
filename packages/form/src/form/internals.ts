import { SvelteMap } from "svelte/reactivity";

import { REF_FLAG, type RPath } from "#core/index.js";
import { getNodeByKeys, insertValue } from "#lib/trie.js";

import type { Config } from "./config.js";
import type { FieldState } from "./field-state.js";
import type { FieldPath } from "./id.js";
import type { PathTrieRef, RegisteredPathTrieRef, Update } from "./model.js";
import type { ValidationError } from "./validator.js";

export const FORM_CONTEXT = Symbol("form-context");

export const FORM_VALUE = Symbol("form-value");

export const FORM_ID_PREFIX = Symbol("form-id-prefix");
export const FORM_ERRORS = Symbol("form-errors");
export const FORM_ID_FROM_PATH = Symbol("form-id-from-path");
export const FORM_PATHS_TRIE_REF = Symbol("form-paths-trie-ref");
export const FORM_MARK_SCHEMA_CHANGE = Symbol("form-mark-schema-change");
export const FORM_KEYED_ARRAYS = Symbol("form-keyed-arrays");
export const FORM_FIELDS_VALIDATION_MODE = Symbol(
  "form-fields-validation-mode"
);
export const FORM_ROOT_PATH = Symbol("form-root-path");
export const FORM_UI_SCHEMA_ROOT = Symbol("form-ui-schema-root");
export const FORM_UI_SCHEMA = Symbol("form-ui-schema");
export const FORM_UI_OPTIONS_REGISTRY = Symbol("form-ui-options-registry");
export const FORM_UI_EXTRA_OPTIONS = Symbol("form-ui-extra-options");
export const FORM_ID_BUILDER = Symbol("form-id-builder");
export const FORM_ICONS = Symbol("form-icons");
export const FORM_DISABLED = Symbol("form-disabled");
export const FORM_DATA_URL_TO_BLOB = Symbol("form-data-url-to-blob");
export const FORM_TRANSLATION = Symbol("form-translation");
export const FORM_TRANSLATE = Symbol("form-translate");
export const FORM_RESOLVER = Symbol("form-resolver");
export const FORM_THEME = Symbol("form-theme");
export const FORM_FIELDS_STATE_MAP = Symbol("form-fields-state-map");
export const FORM_CONFIGS_CACHE = Symbol("form-schemas-cache");
export const FORM_INITIAL_DEFAULTS_GENERATED = Symbol(
  "form-initial-defaults-generated"
);
export const FORM_INITIAL_VALUE = Symbol("form-initial-value");
export const FORM_VALIDATION_REQUEST = Symbol("form-validation-request");

export function internalRegisterFieldPath(
  ref: RegisteredPathTrieRef<FieldPath>,
  path: RPath
): FieldPath {
  // A registered `FieldPath` is already the canonical trie value; skip the
  // lookup so callers that hold one do not pay for it again.
  if (ref.registered.has(path as FieldPath)) {
    return path as FieldPath;
  }
  const node = getNodeByKeys(ref.current, path);
  if (node !== undefined && node.value !== undefined) {
    ref.registered.add(node.value);
    return node.value;
  }
  // Copy caller-owned paths: the canonical path is used as a `Map` key and as
  // an identity in the ID cache, so mutating the original array afterwards
  // must not desynchronize it from the trie.
  const p = path.slice() as unknown as FieldPath;
  if (node === undefined) {
    ref.current = insertValue(ref.current, path, p);
  } else {
    node.value = p;
  }
  ref.registered.add(p);
  return p;
}

// TODO: Should we consider `expanded` state or not?
export function internalIsCycleRef(
  pathsRef: PathTrieRef<FieldPath>,
  map: WeakMap<FieldPath, Config>,
  path: RPath,
  ref: string
) {
  let node = pathsRef.current;
  let nextKey = path[0];
  for (let i = 0; node && i < path.length; i++) {
    const key = nextKey;
    // NOTE: `path[i + 1]` may be out of bounds on the last iteration
    nextKey = path[i + 1];
    const p = node.value;
    if (
      p &&
      typeof nextKey !== "number" &&
      map.get(p)?.schema?.[REF_FLAG] === ref
    ) {
      return true;
    }
    node = node.values.get(key!);
  }
  return false;
}

export function internalSetFieldState(
  map: SvelteMap<FieldPath, FieldState>,
  path: FieldPath,
  state: FieldState
) {
  const currentFlags = map.get(path) ?? 0;
  map.set(path, currentFlags | state);
}

export function internalHasFieldState(
  map: SvelteMap<FieldPath, FieldState>,
  path: FieldPath,
  state: FieldState
) {
  return ((map.get(path) ?? 0) & state) > 0;
}

/**
This class must maintain two invariants:
- Field errors list should contain at leas one error
- Errors in the field errors list must be unique
**/
export class FormErrors {
  #map = new SvelteMap<
    FieldPath,
    {
      set: Set<string>;
      array: string[];
    }
  >();

  constructor(private readonly ref: RegisteredPathTrieRef<FieldPath>) {}

  assign(entries: Iterable<readonly [FieldPath, string[]]>) {
    this.#map.clear();
    for (const entry of entries) {
      let array = entry[1];
      const set = new Set(array);
      if (array.length > set.size) {
        array = Array.from(set);
      }
      this.#map.set(entry[0], {
        set,
        array,
      });
    }
    return this;
  }

  updateErrors(errors: ReadonlyArray<ValidationError>): this {
    this.#map.clear();
    for (const { path, message } of errors) {
      const p = internalRegisterFieldPath(this.ref, path);
      const field = this.#map.get(p);
      if (field) {
        const l = field.set.size;
        field.set.add(message);
        if (l < field.set.size) {
          field.array.push(message);
        }
      } else {
        const array = [message];
        this.#map.set(p, {
          set: new Set(array),
          array,
        });
      }
    }
    return this;
  }

  getFieldErrors(path: FieldPath): ReadonlyArray<string> | undefined {
    return this.#map.get(path)?.array;
  }

  /**
   * Moves the errors filed under a key directly below `path` to the key
   * `mapKey` returns, dropping them when it returns `undefined`. Errors at
   * `path` itself and under keys `mapKey` leaves alone stay put. Errors that
   * land on the same path are merged.
   */
  moveUnder(
    path: FieldPath,
    mapKey: (key: RPath[number]) => RPath[number] | undefined
  ): this {
    // Structural commands run on every insert/remove/move/swap, most of which
    // happen before the form has been validated.
    if (this.#map.size === 0) {
      return this;
    }
    const depth = path.length;
    const moved: Array<[FieldPath, { set: Set<string>; array: string[] }]> = [];
    const removed: FieldPath[] = [];
    for (const [p, errors] of this.#map) {
      if (p.length <= depth) {
        continue;
      }
      let under = true;
      for (let i = 0; i < depth; i++) {
        if (p[i] !== path[i]) {
          under = false;
          break;
        }
      }
      if (!under) {
        continue;
      }
      const oldKey = p[depth]!;
      const newKey = mapKey(oldKey);
      if (newKey === undefined) {
        removed.push(p);
      } else if (newKey !== oldKey) {
        removed.push(p);
        moved.push([
          internalRegisterFieldPath(
            this.ref,
            p.length === depth + 1
              ? [...path, newKey]
              : [...path, newKey, ...p.slice(depth + 1)]
          ),
          errors,
        ]);
      }
    }
    if (removed.length === 0) {
      return this;
    }
    // Remove every source before adding the destinations, so a destination
    // that was also a source does not keep the errors that moved away.
    for (const p of removed) {
      this.#map.delete(p);
    }
    // A destination that is currently free takes over the moved entry as-is,
    // so its list keeps the same identity for readers. Errors already filed at
    // an occupied destination keep their place; arriving errors are appended.
    for (const [target, errors] of moved) {
      const existing = this.#map.get(target);
      if (existing === undefined) {
        this.#map.set(target, errors);
        continue;
      }
      for (const message of errors.array) {
        if (!existing.set.has(message)) {
          existing.set.add(message);
          existing.array.push(message);
        }
      }
    }
    return this;
  }

  updateFieldErrors(path: FieldPath, errors: Update<string[]>) {
    if (typeof errors === "function") {
      const arr = this.#map.get(path)?.array ?? [];
      errors = errors(arr);
    }
    if (errors.length > 0) {
      const set = new Set(errors);
      this.#map.set(path, {
        set,
        array: errors.length > set.size ? Array.from(set) : errors,
      });
    } else {
      this.#map.delete(path);
    }
    return errors.length === 0;
  }

  hasErrors() {
    return this.#map.size > 0;
  }

  clear() {
    this.#map.clear();
  }

  *[Symbol.iterator](): Generator<[FieldPath, string[]]> {
    for (const pair of this.#map) {
      yield [pair[0], pair[1].array];
    }
  }
}
