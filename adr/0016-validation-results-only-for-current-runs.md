# 0016. Validation results only reach handlers for the current request

## Decision

`validate` stores the run it started as the form's current validation request
and returns nothing; results are reported through `onValid`, `onInvalid`, and
`onValidationProcessError`. A result reaches those handlers only while both
checks pass:

- `form.validation` is still the task the call started (a reactive
  `initialValue` reseed replaces the task);
- the call is still the form's current validation request.

Starting a newer `validate` replaces the request, while `cancelValidation`
clears it. A call rejected by `waitPrevious` did not start a run, so it
restores the request it replaced and the running call still delivers its
handlers. A superseded request also ignores `InitializationError`, which means
the request was dropped by `waitPrevious`, not that validation failed.

The cleanup is a public form command, `cancelValidation(form)`, rather than
duplicated request and task bookkeeping: it clears the request and both task
slots. `reset`, `BasicForm`'s teardown attachment, and the `handlers(form)`
cleanup call it.

The request bookkeeping lives beside `validate` rather than in `createTask`.
`Task` and `runAsync` keep their existing behavior for all combinators.

## Why

The task's `runAsync` promise describes the work the task started, not the
request the caller made. With `forgetPrevious`, the previous run's promise
resolves with its own result even though the task already ignored it; after a
`reset`, the same run can settle while the task is idle. The callbacks
(`onSuccess` / `onFailure`) are already gated to the current run, but the
promise intentionally is not, so a result alone cannot tell `validate` whether
it may be applied.

`validate` knows which call must deliver the handlers. Recording that call and
clearing it at the points that change the form's validation intent closes the
bug without changing what `runAsync` returns to anyone else. There is no need
to hand the caller a second promise: the command is fire-and-forget and the
handlers already describe completion.

## Rejected alternatives

- Rejecting a superseded or cleared `runAsync` with a task-level
  `StaleRunError`. It changes public task semantics for every combinator and
  turns a forgotten result that used to resolve into an unhandled rejection.
- Exposing a run id or generation on the task. It leaks an implementation
  detail into the public task API and still needs form-level invalidation for
  reset and teardown.
- Letting `BasicForm` import `FORM_VALIDATION_REQUEST` and clear both tasks
  inline. Components would depend on a form internal, and every teardown site
  would repeat the same three-part cleanup.
- Returning a deferred promise from `validate` so callers can await it. Nothing
  awaits the command; the handlers already report the result, and the deferred
  only added settlement plumbing for cancelled requests.
- Checking `task.matches("success")` / `"failed"` in `validate`. It reads the
  latest run's status, so an older run settling after a newer success or failure
  still looks current.
- Comparing value snapshots in `validate`. It misses an abort that leaves the
  value unchanged and costs a deep comparison per validation.
- Making `reset` recreate the validation derived, for example with a version
  source. It would not cover the attachment teardown, and it adds reactive state
  and a reseed-like path for a command that already clears the tasks
  synchronously.
- Reporting an ignored request (`InitializationError`) as a validation process
  error. The documented `waitPrevious` behavior means the run was superseded,
  not that validation failed.

Related: [ADR 0015](./0015-validation-cleanup-follows-the-value.md).
