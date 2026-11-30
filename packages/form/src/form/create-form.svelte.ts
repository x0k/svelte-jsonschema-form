import { getAbortSignal } from "svelte";
import type { Attachment } from "svelte/attachments";
import { on } from "svelte/events";
import { SvelteMap } from "svelte/reactivity";

import {
  DEPENDENCIES_KEY,
  IF_KEY,
  isSchemaDeepEqual,
  isValueDeepEqual,
  retrieveSchema,
  sanitizeDataForNewSchema,
  schemaHasNestedConditional,
  type ValueHandler,
  type Schema,
  type Validator,
  type Logger,
} from "#core/index.js";
import {
  CORE_ROOT_SCHEMA,
  CORE_VALIDATOR,
  CORE_MERGER,
  CORE_VALUE_HANDLER,
  CORE_LOGGER,
} from "#core/internals.js";
import { createDataURLtoBlob } from "#lib/file.js";
import { weakMemoize } from "#lib/memoize.js";
import type { SchedulerYield } from "#lib/scheduler.js";
import {
  abortPrevious,
  createTask,
  type TasksCombinator,
  type FailedTask,
  debounce,
} from "#lib/task.svelte.js";
import type { DeepPartial } from "#lib/types.js";

import type { Theme } from "./components.js";
import type { Config } from "./config.js";
import type { FieldsValidation, FormValidation } from "./errors.js";
import type { ResolveFieldType } from "./fields.js";
import type { Icons } from "./icons.js";
import {
  DEFAULT_ID_PREFIX,
  type FieldPath,
  type FormIdBuilder,
  type Id,
} from "./id.js";
import {
  FORM_DATA_URL_TO_BLOB,
  FORM_UI_EXTRA_OPTIONS,
  FORM_FIELDS_VALIDATION_MODE,
  FORM_KEYED_ARRAYS,
  FORM_UI_SCHEMA,
  FORM_UI_SCHEMA_ROOT,
  FORM_VALUE,
  FORM_UI_OPTIONS_REGISTRY,
  FORM_DISABLED,
  FORM_RESOLVER,
  FORM_THEME,
  FORM_TRANSLATION,
  FORM_TRANSLATE,
  FORM_ICONS,
  FORM_MARK_SCHEMA_CHANGE,
  FORM_FIELDS_STATE_MAP,
  FORM_ID_FROM_PATH,
  internalRegisterFieldPath,
  FORM_ROOT_PATH,
  FORM_ERRORS,
  FORM_PATHS_TRIE_REF,
  FORM_ID_PREFIX,
  FormErrors,
  FORM_CONFIGS_CACHE,
  FORM_ID_BUILDER,
  FORM_INITIAL_DEFAULTS_GENERATED,
  FORM_INITIAL_VALUE,
  FORM_VALIDATION_REQUEST,
} from "./internals.js";
import type { FormMerger } from "./merger.js";
import {
  create,
  type Creatable,
  type FormValue,
  type FormValueChange,
  type FormValueRef,
  type KeyedArraysMap,
  type RegisteredPathTrieRef,
  type Update,
} from "./model.js";
import { createFormValueReconciler } from "./reconcile.js";
import {
  getStaleDefaultsTriggerKeys,
  rebuildOldFormData,
  StaleDefaultsPass,
  type StaleDefaultsTriggerKeys,
} from "./stale-defaults/index.js";
import {
  cancelValidation,
  getChildPath,
  reset,
  updateErrors,
  updateFieldErrors,
  validate,
  type FormState,
  type ValidateHandlers,
} from "./state/index.js";
import { createTranslate, type Translation } from "./translation.js";
import {
  resolveUiRef,
  type ExtraUiOptions,
  type UiOptionsRegistry,
  type UiSchemaRoot,
} from "./ui-schema.js";
import type { FieldsValidationMode } from "./validation.js";
import {
  isFieldValueValidator,
  isAsyncFieldValueValidator,
  type AsyncFormValueValidator,
  type AsyncFieldValueValidator,
  type ValidationError,
  type ValidationResult,
  type FormValidator,
} from "./validator.js";
import type { FormValueHandler } from "./value-handler.js";
import { createFormValueStore } from "./value-store.js";

export const DEFAULT_FIELDS_VALIDATION_DEBOUNCE_MS = 300;

export type InitialErrors =
  | ValidationError[]
  // WARN: This should't be an array
  | Iterable<readonly [FieldPath, string[]]>;

const UI_OPTIONS_REGISTRY_KEY = "uiOptionsRegistry";

export type UiOptionsRegistryOption = keyof UiOptionsRegistry extends never
  ? {
      [UI_OPTIONS_REGISTRY_KEY]?: UiOptionsRegistry;
    }
  : {
      [UI_OPTIONS_REGISTRY_KEY]: UiOptionsRegistry;
    };

function createValueRef(initialValue: FormValue): FormValueRef {
  let value = $state(initialValue);
  return {
    get current() {
      return value;
    },
    set current(v) {
      value = v;
    },
  };
}

export interface IdBuilderFactoryOptions {
  idPrefix: string;
  schema: Schema;
  uiSchema: UiSchemaRoot;
  uiOptionsRegistry: UiOptionsRegistry;
  validator: Validator;
  merger: FormMerger;
  valueHandler: ValueHandler;
  valueRef: FormValueRef;
  logger: Logger;
}

export interface ValidatorFactoryOptions {
  schema: Schema;
  uiSchema: UiSchemaRoot;
  uiOptionsRegistry: UiOptionsRegistry;
  /**
   * This is a getter that can be used to access the Merger lazily.
   */
  merger: () => FormMerger;
  /**
   * The value handler, for validators that need a core context.
   */
  valueHandler: ValueHandler;
  logger: Logger;
}

export interface MergerFactoryOptions {
  validator: Validator;
  schema: Schema;
  uiSchema: UiSchemaRoot;
  uiOptionsRegistry: UiOptionsRegistry;
  valueHandler: ValueHandler;
  logger: Logger;
}

export interface FormValueHandlerOptions {
  schema: Schema;
  uiSchema: UiSchemaRoot;
  uiOptionsRegistry: UiOptionsRegistry;
}

export interface LoggerFactoryOptions extends FormValueHandlerOptions {}

export interface FormOptions<T>
  extends ValidateHandlers<T, FailedTask<unknown>>, UiOptionsRegistryOption {
  schema: Schema;
  theme: Theme;
  translation: Translation;
  resolver: (ctx: FormState<T>) => ResolveFieldType;
  idBuilder: Creatable<FormIdBuilder, IdBuilderFactoryOptions>;
  validator: Creatable<FormValidator<T>, ValidatorFactoryOptions>;
  merger: Creatable<FormMerger, MergerFactoryOptions>;
  /**
   * Compares values for change detection and copies them before in-place
   * updates.
   */
  valueHandler: Creatable<FormValueHandler, FormValueHandlerOptions>;
  /**
   * Receives warnings and errors raised while resolving the schema, rendering
   * fields, and validating data.
   *
   * Pass a logger, or a factory that creates one for this form. The factory
   * receives the form's schema, UI schema and UI options registry. Pass a
   * factory when the logger keeps per-form state, such as the record of
   * messages it has already reported.
   */
  logger: Creatable<Logger, LoggerFactoryOptions>;
  /**
   * @default DEFAULT_ID_PREFIX
   */
  idPrefix?: string;
  icons?: Icons;
  uiSchema?: UiSchemaRoot;
  extraUiOptions?: ExtraUiOptions;
  fieldsValidationMode?: FieldsValidationMode;
  disabled?: boolean;
  /**
   * The form's initial value. Changing it after creation reseeds the form like
   * `reset`: it clears validation and field state and recreates errors from
   * `initialErrors`.
   */
  initialValue?: DeepPartial<T>;
  initialErrors?: InitialErrors;
  /**
   * @default waitPrevious
   */
  validationCombinator?: TasksCombinator<
    [FormValue],
    ValidationResult<T>,
    unknown
  >;
  /**
   * @default 500
   */
  validationDelayedMs?: number;
  /**
   * @default 8000
   */
  validationTimeoutMs?: number;
  /**
   * @default 300
   */
  fieldsValidationDebounceMs?: number;
  /**
   * @default abortPrevious
   */
  fieldsValidationCombinator?: TasksCombinator<
    [Config, FormValue],
    Update<string[]>,
    unknown
  >;
  /**
   * @default 500
   */
  fieldsValidationDelayedMs?: number;
  /**
   * @default 8000
   */
  fieldsValidationTimeoutMs?: number;
  /**
   * Field validation error handler
   */
  onFieldsValidationProcessError?: (
    state: FailedTask<unknown>,
    config: Config,
    value: FormValue
  ) => void;
  schedulerYield?: SchedulerYield;
}

export function createForm<T>(options: FormOptions<T>): FormState<T> {
  // STATE BEGIN
  const idPrefix = $derived(options.idPrefix ?? DEFAULT_ID_PREFIX);
  const uiSchemaRoot = $derived(options.uiSchema ?? {});
  const uiSchema = $derived(resolveUiRef(uiSchemaRoot, options.uiSchema) ?? {});
  const uiOptionsRegistry = $derived(options[UI_OPTIONS_REGISTRY_KEY] ?? {});
  const pathsTrieRef: RegisteredPathTrieRef<FieldPath> = $derived.by(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    options.schema;
    return {
      current: undefined,
      registered: new WeakSet(),
    };
  });
  const rootPath = $derived(internalRegisterFieldPath(pathsTrieRef, []));
  const logger = $derived(
    create(options.logger, {
      schema: options.schema,
      uiSchema: uiSchemaRoot,
      uiOptionsRegistry,
    })
  );
  const valueHandler = $derived(
    create(options.valueHandler, {
      schema: options.schema,
      uiSchema: uiSchemaRoot,
      uiOptionsRegistry,
    })
  );
  const validator = $derived(
    create(options.validator, {
      uiSchema: uiSchemaRoot,
      uiOptionsRegistry,
      schema: options.schema,
      merger: (): FormMerger => merger,
      valueHandler,
      logger,
    })
  );
  const merger = $derived(
    create(options.merger, {
      validator,
      schema: options.schema,
      uiSchema: uiSchemaRoot,
      uiOptionsRegistry,
      valueHandler,
      logger,
    })
  );
  const valueRef = $derived(
    createValueRef(
      merger.mergeFormDataAndSchemaDefaults({
        formData: options.initialValue as FormValue,
        schema: options.schema,
      })
    )
  );
  // The stale-default search needs to know which values the user wrote and what
  // they replaced, so it can resolve the old schema without cloning form data.
  // A path is stored once: replaying writes from latest to earliest keeps the
  // first old value, so later writes to the same path add nothing. The value
  // commands hand out canonical `FieldPath`s, so the path itself is the key.
  const pendingChanges = new Map<FieldPath, FormValueChange>();
  // A reactive `initialValue` recreates `valueRef`, reseeding the form value
  // like a reset, so history recorded against the previous ref no longer
  // applies.
  let pendingChangesRef: FormValueRef | undefined;
  const idBuilder: FormIdBuilder = $derived(
    create(options.idBuilder, {
      idPrefix,
      schema: options.schema,
      uiSchema: uiSchemaRoot,
      uiOptionsRegistry,
      merger: merger,
      validator: validator,
      valueHandler,
      valueRef,
      logger,
    })
  );
  // A `dependencies`/`if` branch switch nested inside an object property never changes the ROOT retrieved
  // schema (only the schema's own top-level `dependencies`/`if` get resolved into it), so comparing
  // retrieved schemas below can't detect it (#5250). When the schema has such a nested conditional,
  // sanitization must still be attempted.
  const hasNestedConditionalSchema = $derived(
    schemaHasNestedConditional(options.schema)
  );
  // Only dependency and conditional branches can swap a declared default.
  // `schemaHasNestedConditional` deliberately ignores the schema's own
  // top-level keywords, so the root has to be checked separately.
  const mayDropStaleDefaults = $derived(
    hasNestedConditionalSchema ||
      DEPENDENCIES_KEY in options.schema ||
      IF_KEY in options.schema
  );
  // The defaults pass is only needed when a change can swap a conditional
  // branch. Recording every change is still required to tell user edits from
  // untouched defaults, but scheduling the (linear) pass for unrelated fields
  // made ordinary typing O(form size).
  const staleDefaultsTriggerKeys: StaleDefaultsTriggerKeys = $derived(
    getStaleDefaultsTriggerKeys(options.schema)
  );
  const idCache = new WeakMap<FieldPath, Id>();
  const idFromPath = $derived(
    weakMemoize(idCache, (path) => idBuilder.fromPath(path) as Id)
  );
  const errors = $derived.by(() => {
    void valueRef;
    const errors = new FormErrors(pathsTrieRef);
    const initial = options.initialErrors;
    if (initial === undefined) {
      return errors;
    }
    return Array.isArray(initial)
      ? errors.updateErrors(initial)
      : errors.assign(initial);
  });
  const disabled = $derived(options.disabled ?? false);
  const fieldsValidationMode = $derived(options.fieldsValidationMode ?? 0);
  const keyedArrays: KeyedArraysMap = new WeakMap();
  const schedulerYield: SchedulerYield = $derived(
    (options.schedulerYield ??
      (typeof scheduler !== "undefined" && "yield" in scheduler))
      ? scheduler.yield.bind(scheduler)
      : ({ signal }: Parameters<SchedulerYield>[0]) =>
          new Promise((resolve, reject) => {
            setTimeout(() => {
              if (signal.aborted) {
                reject(signal.reason);
              } else {
                resolve();
              }
            }, 0);
          })
  );
  const dataUrlToBlob = $derived(createDataURLtoBlob(schedulerYield));
  const translate = $derived(createTranslate(options.translation));
  const fieldsStateMap = $derived.by(() => {
    void valueRef;
    return new SvelteMap<FieldPath, number>();
  });
  let isFirstRender = true;
  let initialDefaultsGenerated = $derived.by(() => {
    void valueRef;
    const result = isFirstRender;
    isFirstRender = false;
    return result;
  });
  // STATE END

  const validateForm: AsyncFormValueValidator<T>["validateFormValueAsync"] =
    $derived.by(() => {
      if ("validateFormValueAsync" in validator) {
        return (signal, formValue) =>
          validator.validateFormValueAsync(signal, formValue);
      }
      return (_, formValue) =>
        Promise.resolve(validator.validateFormValue(formValue));
    });

  const validation: FormValidation<T> = $derived.by(() => {
    const ref = valueRef;
    const task = createTask({
      async execute(signal, value) {
        return await validateForm(signal, value);
      },
      onSuccess(result) {
        if (ref !== valueRef) {
          return;
        }
        updateErrors(formState, result.errors ?? []);
        if (result.errors === undefined) {
          options.onValid?.(result.value);
          fieldsStateMap.clear();
          return;
        }
        options.onInvalid?.(result);
      },
      onFailure(error) {
        if (ref !== valueRef) {
          return;
        }
        updateFieldErrors(formState, rootPath, [
          translate("validation-process-error", { error }),
        ]);
        options.onValidationProcessError?.(error);
      },
      get combinator() {
        return options.validationCombinator;
      },
      get delayedMs() {
        return options.validationDelayedMs;
      },
      get timeoutMs() {
        return options.validationTimeoutMs;
      },
    });
    getAbortSignal().addEventListener(
      "abort",
      () => {
        formState[FORM_VALIDATION_REQUEST] = undefined;
        task.clear();
      },
      {
        once: true,
      }
    );
    return task;
  });

  const validateFields = $derived.by<
    AsyncFieldValueValidator["validateFieldValueAsync"]
  >(() => {
    if (isAsyncFieldValueValidator(validator)) {
      return (signal, config, value) =>
        validator.validateFieldValueAsync(signal, config, value);
    }
    if (isFieldValueValidator(validator)) {
      return (_, config, value) =>
        Promise.resolve(validator.validateFieldValue(config, value));
    }
    return () => Promise.resolve([]);
  });

  const fieldsValidation: FieldsValidation = $derived.by(() => {
    const ref = valueRef;
    const task = createTask({
      execute: debounce(
        // To maintain reactivity
        (s, c, v) => validateFields(s, c, v),
        () => options.fieldsValidationDebounceMs ?? 300
      ),
      onSuccess(fieldErrors, config) {
        if (ref !== valueRef) {
          return;
        }
        updateFieldErrors(formState, config.path, fieldErrors);
      },
      onFailure(error, config, value) {
        if (ref !== valueRef) {
          return;
        }
        if (error.reason !== "aborted") {
          updateFieldErrors(formState, config.path, [
            translate("validation-process-error", { error }),
          ]);
        }
        options.onFieldsValidationProcessError?.(error, config, value);
      },
      get combinator() {
        return options.fieldsValidationCombinator ?? abortPrevious;
      },
      get delayedMs() {
        return options.fieldsValidationDelayedMs;
      },
      get timeoutMs() {
        return options.fieldsValidationTimeoutMs;
      },
    });
    getAbortSignal().addEventListener("abort", () => task.clear(), {
      once: true,
    });
    return task;
  });

  const valueStore = createFormValueStore({
    // `valueRef` may be recreated when the schema or initial value changes, so
    // the store reads through a stable ref instead of capturing the first one.
    valueRef: {
      get current() {
        return valueRef.current;
      },
      set current(v) {
        valueRef.current = v;
      },
    },
    keyedArrays,
    copyForChange: (value) => valueHandler.copyForChange(value),
    onWrite(write) {
      if (write.kind === "replace") {
        pendingChanges.clear();
        pendingChangesRef = valueRef;
      } else {
        recordChange(write.change);
      }
    },
  });

  const formState: FormState<T> = {
    get validation() {
      return validation;
    },
    get fieldsValidation() {
      return fieldsValidation;
    },
    // CORE INTERNALS
    get [CORE_ROOT_SCHEMA]() {
      return options.schema;
    },
    get [CORE_VALIDATOR]() {
      return validator;
    },
    get [CORE_MERGER]() {
      return merger;
    },
    get [CORE_VALUE_HANDLER]() {
      return valueHandler;
    },
    get [CORE_LOGGER]() {
      return logger;
    },
    // FORM INTERNALS
    [FORM_VALUE]: valueStore,
    [FORM_VALIDATION_REQUEST]: undefined,
    [FORM_CONFIGS_CACHE]: new WeakMap(),
    get [FORM_FIELDS_STATE_MAP]() {
      return fieldsStateMap;
    },
    get [FORM_INITIAL_VALUE]() {
      return options.initialValue;
    },
    get [FORM_INITIAL_DEFAULTS_GENERATED]() {
      return initialDefaultsGenerated;
    },
    set [FORM_INITIAL_DEFAULTS_GENERATED](v) {
      initialDefaultsGenerated = v;
    },
    get [FORM_ID_PREFIX]() {
      return idPrefix;
    },
    get [FORM_ERRORS]() {
      return errors;
    },
    get [FORM_PATHS_TRIE_REF]() {
      return pathsTrieRef;
    },
    get [FORM_ID_FROM_PATH]() {
      return idFromPath;
    },
    get [FORM_ROOT_PATH]() {
      return rootPath;
    },
    get [FORM_FIELDS_VALIDATION_MODE]() {
      return fieldsValidationMode;
    },
    get [FORM_DATA_URL_TO_BLOB]() {
      return dataUrlToBlob;
    },
    get [FORM_KEYED_ARRAYS]() {
      return keyedArrays;
    },
    get [FORM_UI_SCHEMA_ROOT]() {
      return uiSchemaRoot;
    },
    get [FORM_UI_SCHEMA]() {
      return uiSchema;
    },
    get [FORM_UI_EXTRA_OPTIONS]() {
      return options.extraUiOptions;
    },
    get [FORM_UI_OPTIONS_REGISTRY]() {
      return uiOptionsRegistry;
    },
    get [FORM_DISABLED]() {
      return disabled;
    },
    get [FORM_ID_BUILDER]() {
      return idBuilder;
    },
    get [FORM_RESOLVER]() {
      return fieldTypeResolver;
    },
    get [FORM_THEME]() {
      return options.theme;
    },
    get [FORM_TRANSLATION]() {
      return options.translation;
    },
    get [FORM_TRANSLATE]() {
      return translate;
    },
    get [FORM_ICONS]() {
      return options.icons;
    },
    [FORM_MARK_SCHEMA_CHANGE]: scheduleDefaultsInjection,
  };
  const reconcileFormValue = $derived(createFormValueReconciler(formState));
  const fieldTypeResolver = $derived(options.resolver(formState));

  function recordChange(change: FormValueChange) {
    if (!mayDropStaleDefaults) {
      return;
    }
    if (pendingChangesRef !== valueRef) {
      pendingChanges.clear();
      pendingChangesRef = valueRef;
    }
    if (!pendingChanges.has(change.path)) {
      pendingChanges.set(change.path, change);
    }
    const triggerKeys = staleDefaultsTriggerKeys;
    if (
      triggerKeys === undefined ||
      mayChangeTriggerKey(change.path, triggerKeys)
    ) {
      scheduleDefaultsInjection();
    }
  }
  function takePendingChanges() {
    if (pendingChangesRef !== valueRef) {
      pendingChanges.clear();
      pendingChangesRef = valueRef;
    }
    const changes = [...pendingChanges.values()];
    pendingChanges.clear();
    return changes;
  }
  // A `dependencies` key counts when it is the first path segment (or part of
  // a root array item path); a nested conditional is attributed to the
  // top-level property that contains it.
  function mayChangeTriggerKey(
    path: FieldPath,
    triggerKeys: ReadonlySet<string>
  ) {
    for (const part of path) {
      if (typeof part === "string") {
        return triggerKeys.has(part);
      }
    }
    // Replacing the whole value, or an item of a root-level array, can change
    // any condition.
    return true;
  }
  let isDefaultsInjectionQueued = false;
  function scheduleDefaultsInjection() {
    if (isDefaultsInjectionQueued) return;
    isDefaultsInjectionQueued = true;
    queueMicrotask(injectSchemaDefaults);
  }
  function injectSchemaDefaults() {
    isDefaultsInjectionQueued = false;
    const changes = takePendingChanges();
    let formData = valueRef.current;
    // The schema the data arrived under is resolved for the data before the
    // pending changes, not for the last schema the derived happened to see: a
    // `markSchemaChange` injection can follow one that has already moved the
    // data to the new schema, and sanitizing it then from the schema of an
    // earlier value would clear what that pass just wrote.
    const oldFormData = rebuildOldFormData(formData, changes);
    let currentRetrievedSchema = retrieveSchema(
      formState,
      options.schema,
      oldFormData
    );
    // The old side is fixed for the whole pass. Later iterations have already
    // dropped values the search must still see on the old side, so rebuilding
    // it from `changes` on each search would lose them.
    const staleDefaultsPass =
      mayDropStaleDefaults && changes.length > 0
        ? new StaleDefaultsPass({
            form: formState,
            changes,
            getChildPath: (parentPath, key) =>
              getChildPath(formState, parentPath, key),
            oldFormData,
            oldSchema: currentRetrievedSchema,
          })
        : undefined;
    const values: FormValue[] = [];

    sanitization: while (true) {
      // Remove a swapped-away branch's default before the fill, so the fill sees
      // the newly selected branch's declaration in this same iteration. The
      // search runs on every sanitizing iteration: replacing one key's default
      // can select a different branch for another key one hop later.
      if (staleDefaultsPass) {
        const newRetrievedSchema = retrieveSchema(
          formState,
          options.schema,
          formData
        );
        formData = staleDefaultsPass.drop(
          formData,
          newRetrievedSchema,
          initialDefaultsGenerated
        );
      }
      formData = merger.mergeFormDataAndSchemaDefaults({
        formData: formData,
        schema: options.schema,
        initialDefaultsGenerated,
      });
      initialDefaultsGenerated = true;

      let hasNewRefill = false;
      if (staleDefaultsPass) {
        const afterFill = staleDefaultsPass.afterFill(formData);
        formData = afterFill.formData;
        hasNewRefill = afterFill.hasNewRefill;
      }

      // A replacement the fill has just written was not seen by the fill that
      // wrote it: that fill ran with the key deleted. Give the key's own
      // conditionals one more pass over the value that is really there.
      if (!hasNewRefill) {
        for (let i = values.length - 1; i >= 0; i--) {
          if (isValueDeepEqual(formState, values[i], formData)) {
            break sanitization;
          }
        }
      }

      const nextRetrievedSchema = retrieveSchema(
        formState,
        options.schema,
        formData
      );
      if (
        !hasNewRefill &&
        !hasNestedConditionalSchema &&
        isSchemaDeepEqual(currentRetrievedSchema, nextRetrievedSchema)
      ) {
        break sanitization;
      }

      values.push(formData);
      const dataBeforeSanitize = formData;
      const sanitizedFormData = sanitizeDataForNewSchema(
        formState,
        nextRetrievedSchema,
        currentRetrievedSchema,
        formData
      );
      // An unchanged retrieved schema that still needs a best-effort pass (a
      // conditional nested below it) gives `sanitizeDataForNewSchema()` nothing
      // it can describe when the schema is a combination wrapper with no
      // `properties` of its own. Keep the value rather than treating the
      // "nothing to sanitize" result as a request to clear it.
      if (
        sanitizedFormData !== undefined ||
        !isSchemaDeepEqual(currentRetrievedSchema, nextRetrievedSchema)
      ) {
        formData = sanitizedFormData;
      }
      if (staleDefaultsPass) {
        formData = staleDefaultsPass.afterSanitize(
          formData,
          dataBeforeSanitize,
          nextRetrievedSchema
        );
      }
      currentRetrievedSchema = nextRetrievedSchema;
    }

    if (staleDefaultsPass) {
      formData = staleDefaultsPass.restoreUnfilled(formData);
    }
    reconcileFormValue(valueRef, formData);
  }

  return formState;
}

/**
 * Wires the `submit` and `reset` events of a `<form>` to `validate` and
 * `reset`. In-flight validation is cancelled when the form is destroyed.
 */
export function handlers<T>(form: FormState<T>): Attachment<HTMLFormElement> {
  return (node) => {
    const disposeSubmit = on(node, "submit", (e) => {
      e.preventDefault();
      void validate(form);
    });
    const disposeReset = on(node, "reset", (e) => {
      e.preventDefault();
      reset(form);
    });
    return () => {
      disposeReset();
      disposeSubmit();
      cancelValidation(form);
    };
  };
}
