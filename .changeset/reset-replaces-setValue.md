---
"@sjsf/form": major
---

`setValue` is removed. Replace the whole value with `reset(form, data)`, which merges schema defaults and clears validation, field state and errors, or with `setValueAtPath(form, [], data)` to keep the form state. `reset(form)` still restores `initialValue`.

A reactive `initialValue` reseed now clears the same state as `reset`: validation, field state and errors, then re-applies `initialErrors`. Field edits and the other value commands leave errors to the validation mode. `validate` only calls its handlers for the current request, so a result that arrives after a reset, a newer `validate` call, or a reseed is discarded. `BasicForm` and the `handlers(form)` attachment cancel pending validation with `cancelValidation(form)` when the `<form>` is destroyed.

Ports the reseed half of <https://github.com/rjsf-team/react-jsonschema-form/pull/5469>.
