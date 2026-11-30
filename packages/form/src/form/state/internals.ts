import type { RPath } from "#core/index.js";

import type { FieldPath } from "../id.js";
import {
  FORM_ERRORS,
  FORM_PATHS_TRIE_REF,
  internalRegisterFieldPath,
} from "../internals.js";
import type { FormState } from "./state.js";

/**
 * Returns the cached `FieldPath` for `path`. When `path` is already a
 * registered `FieldPath`, it is returned as-is without a lookup.
 */
export function getFieldPath<T>(ctx: FormState<T>, path: RPath): FieldPath {
  return internalRegisterFieldPath(ctx[FORM_PATHS_TRIE_REF], path);
}

/**
 * Moves the errors filed under a key of `path` to the key `mapKey` returns,
 * dropping them when it returns `undefined`. Errors at `path` itself and under
 * keys it leaves alone stay put; errors landing on the same path are merged.
 *
 * Does not wrap the write in `untrack`; callers decide whether it is tracked.
 */
export function moveFieldErrors<T>(
  ctx: FormState<T>,
  path: RPath,
  mapKey: (key: RPath[number]) => RPath[number] | undefined
) {
  const errors = ctx[FORM_ERRORS];
  // Structural commands are usually issued before anything has been
  // validated. Skip the path lookup and registration in that case.
  if (!errors.hasErrors()) {
    return;
  }
  errors.moveUnder(getFieldPath(ctx, path), mapKey);
}
