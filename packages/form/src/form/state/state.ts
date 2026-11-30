import { getContext, setContext } from "svelte";
import type { SvelteMap } from "svelte/reactivity";

import type { ValueHandler, CoreContext, Schema } from "#core/index.js";
import {
  CORE_VALUE_HANDLER,
  CORE_MERGER,
  CORE_ROOT_SCHEMA,
  CORE_VALIDATOR,
} from "#core/internals.js";
import type { DataURLToBlob } from "#lib/file.js";
import type { DeepPartial } from "#lib/types.js";

import type { Theme } from "../components.js";
import type { Config } from "../config.js";
import type { FormValidation, FieldsValidation } from "../errors.js";
import type { FieldState } from "../field-state.js";
import type { ResolveFieldType } from "../fields.js";
import type { Icons } from "../icons.js";
import type { FieldPath, FormIdBuilder, Id } from "../id.js";
import {
  FORM_CONTEXT,
  FORM_DATA_URL_TO_BLOB,
  FORM_DISABLED,
  FORM_UI_EXTRA_OPTIONS,
  FORM_RESOLVER,
  FORM_FIELDS_VALIDATION_MODE,
  FORM_ICONS,
  FORM_KEYED_ARRAYS,
  FORM_MARK_SCHEMA_CHANGE,
  FORM_THEME,
  FORM_TRANSLATE,
  FORM_TRANSLATION,
  FORM_UI_OPTIONS_REGISTRY,
  FORM_UI_SCHEMA,
  FORM_UI_SCHEMA_ROOT,
  FORM_VALUE,
  FORM_FIELDS_STATE_MAP,
  FORM_ID_FROM_PATH,
  FORM_ERRORS,
  FORM_PATHS_TRIE_REF,
  FORM_ROOT_PATH,
  FORM_ID_PREFIX,
  FormErrors,
  FORM_CONFIGS_CACHE,
  FORM_ID_BUILDER,
  FORM_INITIAL_DEFAULTS_GENERATED,
  FORM_INITIAL_VALUE,
  FORM_VALIDATION_REQUEST,
} from "../internals.js";
import type { FormMerger } from "../merger.js";
import type {
  FormValue,
  KeyedArraysMap,
  RegisteredPathTrieRef,
} from "../model.js";
import type { Translate, Translation } from "../translation.js";
import {
  type ExtraUiOptions,
  type UiOptionsRegistry,
  type UiSchema,
  type UiSchemaRoot,
} from "../ui-schema.js";
import type { FormValidator } from "../validator.js";
import type { FormValueStore } from "../value-store.js";
import { cancelValidation } from "./validate.js";

export interface FormState<T> extends CoreContext {
  readonly validation: FormValidation<T>;
  readonly fieldsValidation: FieldsValidation;
  // Core internals extensions
  readonly [CORE_ROOT_SCHEMA]: Schema;
  readonly [CORE_VALIDATOR]: FormValidator<T>;
  readonly [CORE_MERGER]: FormMerger;
  readonly [CORE_VALUE_HANDLER]: ValueHandler;
  // Form internals
  readonly [FORM_VALUE]: FormValueStore;
  [FORM_VALIDATION_REQUEST]: Promise<unknown> | undefined;
  [FORM_INITIAL_DEFAULTS_GENERATED]: boolean;
  readonly [FORM_INITIAL_VALUE]: DeepPartial<T> | undefined;
  readonly [FORM_ID_PREFIX]: string;
  readonly [FORM_ROOT_PATH]: FieldPath;
  readonly [FORM_ID_FROM_PATH]: (path: FieldPath) => Id;
  readonly [FORM_PATHS_TRIE_REF]: RegisteredPathTrieRef<FieldPath>;
  readonly [FORM_ERRORS]: FormErrors;
  readonly [FORM_MARK_SCHEMA_CHANGE]: () => void;
  readonly [FORM_KEYED_ARRAYS]: KeyedArraysMap;
  readonly [FORM_FIELDS_VALIDATION_MODE]: number;
  readonly [FORM_UI_SCHEMA_ROOT]: UiSchemaRoot;
  readonly [FORM_UI_SCHEMA]: UiSchema;
  readonly [FORM_UI_OPTIONS_REGISTRY]: UiOptionsRegistry;
  readonly [FORM_UI_EXTRA_OPTIONS]?: ExtraUiOptions;
  readonly [FORM_ID_BUILDER]: FormIdBuilder;
  readonly [FORM_ICONS]?: Icons;
  readonly [FORM_DISABLED]: boolean;
  readonly [FORM_DATA_URL_TO_BLOB]: DataURLToBlob;
  readonly [FORM_TRANSLATION]: Translation;
  readonly [FORM_TRANSLATE]: Translate;
  readonly [FORM_RESOLVER]: ResolveFieldType;
  readonly [FORM_THEME]: Theme;
  readonly [FORM_FIELDS_STATE_MAP]: SvelteMap<FieldPath, FieldState>;
  readonly [FORM_CONFIGS_CACHE]: WeakMap<FieldPath, Config>;
}

export function getFormContext<T>(): FormState<T> {
  return getContext(FORM_CONTEXT);
}

export function setFormContext<T>(form: FormState<T>) {
  setContext(FORM_CONTEXT, form);
}

/**
 * Restores `initialValue`, or replaces the value with `initialData` when it is
 * given, merging schema defaults. Clears validation, field state and all
 * errors.
 *
 * @command
 */
export function reset<T>(form: FormState<T>, initialData?: DeepPartial<T>) {
  cancelValidation(form);
  form[FORM_INITIAL_DEFAULTS_GENERATED] = false;
  form[FORM_FIELDS_STATE_MAP].clear();
  form[FORM_ERRORS].clear();
  form[FORM_VALUE].replace(
    form[CORE_MERGER].mergeFormDataAndSchemaDefaults({
      formData: (initialData === undefined
        ? form[FORM_INITIAL_VALUE]
        : initialData) as FormValue,
      schema: form[CORE_ROOT_SCHEMA],
    })
  );
}
