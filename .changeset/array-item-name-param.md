---
"@sjsf/form": major
---

The array item move, copy and remove labels now translate with the item's title
as an `itemName` parameter. The title comes from the existing `itemTitle` UI
option (or the default row title), so a custom translation can name the row a
button acts on:

```ts
const uiSchema = {
  "ui:translations": {
    "remove-array-item": ({ itemName }) => `Remove ${itemName}`,
    "move-array-item-up": ({ itemName }) => `Move ${itemName} up`,
  },
};
```

The default `en` and `ru` labels are unchanged.

The exported `Text` component now takes its translation arguments as a `params`
prop instead of `args`:

```svelte
<Text
  {config}
  id="remove-array-item"
  {translate}
  params={{ itemName: "Item 1" }}
/>
```
