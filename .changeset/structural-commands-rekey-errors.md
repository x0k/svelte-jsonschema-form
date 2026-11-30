---
"@sjsf/form": minor
---

Structural array commands now keep field errors with the item they belong to: an insert shifts the errors at and after the insertion index, a remove drops the removed item's errors and shifts the later ones, a move or swap carries them to the item's new index, and errors filed at the array itself stay put. Renaming an additional property moves the errors under its old key to the new key. The new `moveFieldErrors(form, path, mapKey)` command exposes the re-keying directly.

Switching a `oneOf`/`anyOf` option now drops every error under the combination path except those the rest field still renders: the properties declared beside the options and, when the parent allows additional or pattern properties, the keys the value holds. This includes shared properties and the old option's own additional and pattern properties. Errors at the field's own path stay. Switching a union type drops every error under the field path and keeps the field's own errors.

Port <https://github.com/rjsf-team/react-jsonschema-form/pull/5471>
