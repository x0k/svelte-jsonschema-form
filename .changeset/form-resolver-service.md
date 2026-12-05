---
"@sjsf/form": major
"@sjsf/sv": patch
---

Field resolution is now a `FormResolver` service instead of a function that
returns a resolver closure:

- `FormResolver.getFieldType(config)` returns the foundational field type. The
  service captures the form state when it is created.
- `FormOptions.resolver` accepts a `Creatable<FormResolver, FormState<T>>`: a
  ready service object or a factory that receives the form state.
- The `resolver` exports from `@sjsf/form/resolvers/basic` and
  `@sjsf/form/resolvers/compat` are renamed to `createFormResolver`. Pass them
  as `resolver: createFormResolver`; a defaults module that spreads into
  `createForm` re-exports the factory as `resolver`.
- `ResolveFieldType` is removed; field types are returned by
  `FormResolver.getFieldType`.
- Generated `defaults` files define a `createFormResolver` factory and export it
  as `resolver`.

```ts
import type { FormResolver, FormState } from "@sjsf/form";

function createFormResolver<T>(formState: FormState<T>): FormResolver {
  return {
    getFieldType(config) {
      // ...
    },
  };
}
```
