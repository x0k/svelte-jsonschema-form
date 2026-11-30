# 0014. `reset` replaces `setValue` and clears every error

## Decision

`setValue(form, value)` is removed. `reset` gains an optional value:

```ts
reset(form); // restore initialValue
reset(form, data); // replace the value with data
```

Both forms merge schema defaults and clear validation, field state and errors.
A caller that wants to replace the value but keep the form state uses
`setValueAtPath(form, [], data)`.

Every whole-value replacement clears all field errors, whatever the shape of
the value: `reset(form, data)`, `reset(form)`, and a reactive `initialValue`
reseed. `setValueAtPath(form, [], data)` is a path edit, not a replacement: it
keeps the current errors. `setValueAtPath` and `updateValueAtPath` also leave
errors alone; validation owns them. Structural array commands and
additional-property renames re-key errors so they follow the data, as recorded
in [ADR 0017](./0017-structural-commands-rekey-errors.md).

## Why

`setValue` and `reset` already shared the whole-value write, the default merge
and the pending-change reset. The remaining differences were error handling and
how much form state to clear, and both can be expressed with the two commands
that already exist: `reset(form, data)` for a full replacement and
`setValueAtPath(form, [], data)` for a state-preserving edit.

Errors are facts about the value that was validated, not independent per-field
properties. A whole-value replacement discards that value, so every error it
produced is suspect: a cross-field error attached to an unchanged field is just
as stale as one attached to a changed field. A single clear-everything rule is
also the only one that is easy to state and test; narrowing to changed fields
requires comparing values and turns a data command into a diffing API.

One reset command also keeps the meaning of “initial” unambiguous: `reset(form)`
always returns to `initialValue`, while `reset(form, data)` is a one-off
replacement that does not move the baseline.

## Consequences

`setValue` callers that relied on its error reconciliation or on keeping field
state must choose:

- `reset(form, data)` when the replacement should behave like a fresh initial
  value, including clearing field state and errors;
- `setValueAtPath(form, [], data)` when the form should keep its state and
  errors.

The state-preserving path does not merge schema defaults; callers that need
them use `reset(form, data)` or write the missing values explicitly. The
SvelteKit integration uses the root path write and then reapplies the server
errors.

A reactive `initialValue` reseed drops the same state as `reset`, then re-seeds
the error map from `initialErrors`; the derived tasks that make that work are
described in [ADR 0015](./0015-validation-cleanup-follows-the-value.md).

## Rejected alternatives

- Keeping `setValue` as a convenience wrapper around `reset`. It preserves a
  second whole-value command whose only unique behavior is “replace but do not
  reset”, which the root path write already provides.
- Adding `keepState`/`keepErrors` flags to `reset`. They turn one command into
  four behaviors and make the default impossible to infer from the name.
- Renaming `setValue` to `replaceValue`. The rename does not remove the overlap
  with `reset` or the root path write.
- Narrowing the error clear to the changed fields, as RJSF does in
  [#5469](https://github.com/rjsf-team/react-jsonschema-form/pull/5469). It
  keeps unchanged fields' errors, but can keep a cross-field error after the
  other side of the relation changed, and it requires a documented change
  matrix for missing keys, `undefined`, array lengths and type changes.
- Leaving errors untouched and relying on validation. Until validation runs,
  the form shows errors that describe a value it no longer holds.
- Clearing only when the root type changes. It is narrower than the problem:
  replacing one object with another of the same type can invalidate errors just
  as well.

Ports <https://github.com/rjsf-team/react-jsonschema-form/pull/5469>.
