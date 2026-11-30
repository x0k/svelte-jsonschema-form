# 0015. Validation cleanup follows the value

## Decision

State that describes a specific form value is derived from `valueRef`, so a
reactive `initialValue` reseed replaces it instead of clearing it from a getter:

- `validation` and `fieldsValidation` are `$derived.by` resources. Each run
  creates a task and registers `getAbortSignal()` to call `task.clear()` when
  the run is replaced or destroyed, which cancels in-flight validation. The
  abort only fires when the derived is read again, so each task also compares
  the `valueRef` it started with to the current one and drops a result that
  arrives after a reseed. `validate` applies the same identity check to the
  handlers of the promise it returns and ignores stale runs; see
  [ADR 0016](./0016-validation-results-only-for-current-runs.md).
- `errors` is recreated on reseed, so the previous errors are dropped and
  `initialErrors` is applied again.
- `fieldsStateMap` is recreated on reseed.
- `initialDefaultsGenerated` re-runs on reseed and reports `false`.
- `pendingChanges` is dropped by the existing `pendingChangesRef` check.

`valueRef` stays a plain derived: putting `getAbortSignal()` on it would also
recreate the error and field-state derived values when the form loses its last
observer.

## Why

`createForm` is intended to be called during component initialization, but the
tasks still have to follow `valueRef`: a reactive `initialValue` reseed must
replace the task before commands read `form.validation` or
`form.fieldsValidation` for the new value. A derived resource gives each value
its own task and lets `getAbortSignal()` cancel the previous one when the
derived is replaced. The `valueRef` identity check keeps that guarantee even
when nothing reads the derived again and the abort therefore never runs.

## Rejected alternatives

- Clearing the state from a getter (`dropReplacedValueState`) or from a single
  abort listener on `valueRef`. Both spread the reseed across the state getters,
  and the `valueRef` listener also fires when the derived loses its last
  observer, which would clear errors and field state when a form is hidden.
- A `$derived.by` plus `$effect.pre` resource
  ([#13310](https://github.com/sveltejs/svelte/issues/13310)). Cancellation would
  be owned by an effect separate from the value that creates the task, and the
  effect runs eagerly even when the value is never observed.
- A `StartStopNotifier` / `createSubscriber` subscription
  ([#13249 comment](https://github.com/sveltejs/svelte/issues/13249#issuecomment-2352415361)).
  It fires when the first or last observer subscribes, not when the value is
  replaced, and a mounted form always has an observer.
- `AbortSignal.any([taskSignal, getAbortSignal()])`. The derived signal aborts
  with `StaleReactionError`, which the task would report as a validation
  process error; `task.clear()` is still needed to reset the task and to cancel
  it silently.

Related: [ADR 0014](./0014-reset-replaces-setValue.md) fixes the state a
whole-value replacement clears. Upstream context:
[rjsf#5469](https://github.com/rjsf-team/react-jsonschema-form/pull/5469).
