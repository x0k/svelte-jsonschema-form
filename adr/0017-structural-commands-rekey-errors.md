# 0017. Structural value commands re-key field errors

## Decision

Structural changes to the form value carry field errors along with the data
they describe. The array commands re-key the errors under the array's path: an
insert shifts the indices at and after the insertion point, a remove drops the
removed item's errors and shifts the later ones, and a move or swap follows the
items to their new indices. An additional-property rename moves the errors
under the old property name to the new one. Errors filed at the path being
changed stay put, and errors that land on an existing path are merged. The new
`moveFieldErrors(form, path, mapKey)` command exposes the re-keying directly;
it drops an error when `mapKey` returns `undefined`.

`FormErrors.moveUnder` performs the re-keying in place over the sparse error
map: it removes the sources before adding the destinations and reuses the moved
`{ set, array }` entries when a destination is free, so a reader's list keeps
its identity. Appending at the end skips the scan because no index shifts, and a
form with no errors skips the path lookup and registration.

Switching a `oneOf`/`anyOf` option treats the option's subtree as replaced:
every error under the combination path is dropped except those the rest field
still renders. That field renders the properties declared beside the options
and, when the parent allows additional or pattern properties, the keys the
value holds, so an additional property can belong to it rather than to the
option. This covers keys both options declare and the option's own additional
or pattern properties, so no error of the option that was left survives,
without comparing the old and new schemas. Errors filed at the combination
field's own path stay as well. The rest field and the selected option's field
share that path, so an error there may describe a field that is still rendered,
and validation owns it.

Switching a union's selected type drops every error under the field path, since
the old type's fields disappear, but keeps the field's own errors.

RJSF's `useSendOptionSwitch` also drops errors _raised_ at the field's own
path. SJSF has no `errorSchema` raise API, so that case has no counterpart.
Dropping every error at the path would additionally drop errors the shared
object field still owns. An application that writes its own error at the path
can clear it in the selector's change handler; the form does not guess which
errors a field raised.

## Why

Errors are facts about the value that was validated. A structural command moves
the value, so leaving the errors at the old paths attaches them to another item
or property; the user sees an error that describes data the form no longer
holds, and may not be able to clear it because the field that raised it is
gone. Re-keying is cheaper and less destructive than clearing everything,
because the values the user did not touch keep their validation state, just as
the commands keep their data.

The in-place map update matters for reads. Every field reads `getFieldErrors` in
a `$derived`, so the store must keep per-key reactivity; replacing the whole map
invalidates every reader and makes an unchanged list lose its identity. Scanning
the sparse error map is also cheaper than walking the paths trie, which holds
every rendered field path rather than only the fields with errors.

The option switch is the same problem for the selector: the left option's
subtree is replaced. Dropping every error except those the rest field renders
is a single pass over the error map: it needs no comparison with the old or new
option's properties and catches the additional properties the old option
allowed without keeping the ones only it rendered. Keeping errors under keys
both options declare would need a per-switch reconciliation for an error subset
validation refreshes anyway. The properties beside the options and the
additional properties the parent allows stay because they belong to the rest
field, not to either option. Errors at the path itself are left to validation
because the path is shared by more than one rendered field and the flat error
map does not record which field produced an error.

## Consequences

Errors follow data only for the structural commands. `setValueAtPath` and
`updateValueAtPath` remain edits that leave errors to validation, and `reset`
clears every error as described in
[ADR 0014](./0014-reset-replaces-setValue.md).

An option switch therefore leaves an error filed at the combination path in
place until the next validation run, like any other data edit. Every error
below it is dropped except those the rest field renders, so no error outlives
the field that could clear it.

A caller can move errors itself with `moveFieldErrors`, but the helper only
drops or re-keys errors under one key; it never changes errors filed at the path
itself.

## Rejected alternatives

- Rebuilding `FormErrors` for every structural change. It invalidates every
  field's error `$derived` and loses the identity of unchanged lists.
- Using the paths trie to enumerate the affected subtree. It registers every
  rendered field path, not just the ones with errors, so it usually visits more
  paths than scanning the error map.
- Clearing all errors on every structural command, as `reset` does. Reordering
  or inserting an array item does not invalidate the errors of the items that
  stayed.
- Keeping errors under the old keys and hiding them in the UI. The stale errors
  would resurface if the key came back, and submission would still be blocked.
- Clearing the field's own path on an option switch, as RJSF does for raised
  errors. The path is shared by the shared-properties object field and the
  selected option field, and the flat map cannot tell a validator error from an
  application-written one, so clearing it would drop errors of fields that
  remain rendered.
- Reconciling the old and new options' property lists to keep errors of keys
  both declare. It builds a set on every switch and preserves an error that
  validation refreshes anyway; treating the old option's subtree as replaced is
  simpler and leaves no error of the option that was left.
- Dropping every error under the combination path on switch. The properties
  declared beside the options and the additional properties the parent allows
  belong to the object field, which stays rendered, so their errors are still
  valid.

Ports <https://github.com/rjsf-team/react-jsonschema-form/pull/5471>.
