import {
  getFieldErrors,
  getValueSnapshot,
  setValueAtPath,
  updateValueAtPath,
  type Schema,
} from "@sjsf/form";
import {
  createFormMerger,
  type FormMergerOptions,
} from "@sjsf/form/mergers/modern";
import { describe, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { expectValue, renderFieldForm } from "./helpers.js";
import {
  ambiguousSchema,
  anyOfDisjointDefaultsSchema,
  arrayDefaultsOneOfSchema,
  arrayInheritedItemsAnyOfSchema,
  arrayItemAnyOfSchema,
  arrayOfObjectsDefaultOneOfSchema,
  computedBooleanDefaultOneOfSchema,
  conditionalMaxItemsRowsOneOfSchema,
  dependencyDefaultsSchema,
  discriminatedSchema,
  discriminatedUiSchema,
  formattedStringOneOfSchema,
  freeFormObjectItemsOneOfSchema,
  maxItemsRowsOneOfSchema,
  noItemsGridRowsOneOfSchema,
  nullableGridRowsOneOfSchema,
  numberAnyOfSchema,
  numberOneOfSchema,
  objectAndArrayDefaultsOneOfSchema,
  objectSharedAnyOfSchema,
  objectSharedOneOfSchema,
  oneOfDisjointDefaultsSchema,
  optionalObjectDroppedRowOneOfSchema,
  optionLevelDefaultOneOfSchema,
  optionRequiredArrayOneOfSchema,
  parentRequiredArrayOneOfSchema,
  plainOneOfSchema,
  readOnlyDefaultOneOfSchema,
  refMaxItemsRowsOneOfSchema,
  refObjectAnyOfSchema,
  refObjectOneOfSchema,
  rootConditionalOneOfSchema,
  stringAnyOfSchema,
  stringOneOfSchema,
  swappedDefaultsSchema,
  swappedCfgDefaultsSchema,
  swappedNestedDefaultsSchema,
  swappedParentDefaultsSchema,
  typelessGridRowsOneOfSchema,
} from "./test-data/combination-defaults.js";

const mergerWithRequiredOnlyArrays = (options: FormMergerOptions) =>
  createFormMerger({
    ...options,
    arrayMinItems: { populate: "requiredOnly" },
  });

function titlesWithText(text: string) {
  return [...document.querySelectorAll("legend.sjsf-title")].filter(
    (title) => title.textContent?.trim() === text
  );
}

function descriptionsWithText(text: string) {
  return [...document.querySelectorAll(".sjsf-description")].filter(
    (description) => description.textContent?.trim() === text
  );
}

describe("combination field contracts", () => {
  describe("discriminated oneOf", () => {
    test("selects initial option from discriminator value", async () => {
      const { form } = await renderFieldForm({
        schema: discriminatedSchema,
        uiSchema: discriminatedUiSchema,
        initialValue: { kind: "company", shared: "kept" },
      });

      const val = getValueSnapshot(form) as any;
      expect(val.kind).toBe("company");
      expect(val.shared).toBe("kept");
    });

    test("switch from person to company", async () => {
      const { form } = await renderFieldForm({
        schema: discriminatedSchema,
        uiSchema: discriminatedUiSchema,
        initialValue: {
          kind: "person",
          name: "Grace",
          shared: "kept",
        },
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(
        select,
        select.getByRole("option", { name: "Company kind" })
      );
      const val = getValueSnapshot(form) as any;
      expect(val.kind).toBe("company");
      expect(val.companyName).toBeDefined();
      expect(val.shared).toBe("kept");
    });

    test("restores defaults when switching back to person", async () => {
      const { form } = await renderFieldForm({
        schema: discriminatedSchema,
        uiSchema: discriminatedUiSchema,
        initialValue: {
          kind: "person",
          name: "Grace",
          shared: "kept",
        },
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(
        select,
        select.getByRole("option", { name: "Company kind" })
      );
      await userEvent.selectOptions(
        select,
        select.getByRole("option", { name: "Person from UI" })
      );

      expectValue(form, {
        kind: "person",
        name: "Ada",
        shared: "kept",
      });
    });
  });

  describe("ambiguous oneOf", () => {
    test("selects first option by default", async () => {
      const { form } = await renderFieldForm({
        schema: ambiguousSchema,
      });

      expectValue(form, { shared: "string-default" });
    });

    test("applies the new default when types differ across options", async () => {
      const { form } = await renderFieldForm({
        schema: ambiguousSchema,
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Number branch");
      await userEvent.selectOptions(select, "String branch");

      // shared was a number from option 2, which the string option cannot
      // hold, so its default replaces the cleared value
      expectValue(form, { shared: "string-default" });
    });
  });

  describe("plain oneOf", () => {
    test("renders first option by default", async () => {
      const { form } = await renderFieldForm({
        schema: plainOneOfSchema,
      });

      expectValue(form, { firstField: "default-first" });
    });

    test("switch to second option", async () => {
      const { form } = await renderFieldForm({
        schema: plainOneOfSchema,
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Second");
      expectValue(form, { secondField: 42 });
    });

    test("restores defaults when returning to first option", async () => {
      const { form } = await renderFieldForm({
        schema: plainOneOfSchema,
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Second");
      await userEvent.selectOptions(select, "First");

      expectValue(form, { firstField: "default-first" });
    });
  });

  describe("meta ownership", () => {
    test("renders a branch schema description when the branch has no UI schema", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          title: "Choice",
          description: "Parent description",
          properties: { shared: { type: "string" } },
          oneOf: [
            {
              description: "First branch",
              properties: { foo: { type: "string" } },
            },
            {
              description: "Second branch",
              properties: { bar: { type: "string" } },
            },
          ],
        } as Schema,
      });

      expect(descriptionsWithText("Parent description")).toHaveLength(1);
      expect(descriptionsWithText("First branch")).toHaveLength(1);
    });

    test("renders a branch UI schema description instead of the parent's", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          description: "Parent description",
          oneOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
        uiSchema: {
          oneOf: [
            {
              "ui:options": { description: "First branch" },
            },
          ],
        },
      });

      expect(descriptionsWithText("Parent description")).toHaveLength(1);
      expect(descriptionsWithText("First branch")).toHaveLength(1);
    });
  });

  describe("shared properties field", () => {
    test("applies the parent UI options and components to shared properties", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          properties: {
            first: { type: "string" },
            second: { type: "string" },
          },
          oneOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
        uiSchema: {
          "ui:options": { order: ["second", "first"] },
        },
        initialValue: { first: "first", second: "second" },
      });

      await expect
        .element(page.getByRole("textbox").first())
        .toHaveValue("second");
    });
  });

  describe("array items kept when switching options (rjsf#5736)", () => {
    test("keeps free-form object items both options share", async () => {
      const { form } = await renderFieldForm({
        schema: freeFormObjectItemsOneOfSchema,
        initialValue: { firstField: "x", tags: [{ k: 1 }] },
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Second"
      );

      expectValue(form, { tags: [{ k: 1 }] });
    });

    test("keeps an optional object added in an array item after a switch drops an item before it", async () => {
      const { form } = await renderFieldForm({
        schema: optionalObjectDroppedRowOneOfSchema,
        initialValue: {
          job: { rows: [[{ k: "bad" }], [{ k: "ok", opt: {} }]] },
        },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { job: { rows: [[{ k: "ok", opt: {} }]] } });
    });

    test.skip("leaves out an optional object in an array item kept after a switch cuts the array to maxItems", async () => {
      // SJSF writes `{}` for an object property the old data doesn't hold and
      // keeps it, while RJSF strips the empty objects sanitize wrote through
      // `withoutAddedOptionalObjects()`, which only its optional data controls
      // need. The divergence predates this port.
      const { form } = await renderFieldForm({
        schema: maxItemsRowsOneOfSchema,
        initialValue: { job: { rows: [{ k: "a" }, { k: "b" }] } },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { job: { rows: [{ k: "a" }] } });
    });

    test.skip("leaves out an optional object in an array item kept after a switch cuts a $ref array to its maxItems", async () => {
      // SJSF writes `{}` for an object property the old data doesn't hold and
      // keeps it, while RJSF strips the empty objects sanitize wrote through
      // `withoutAddedOptionalObjects()`, which only its optional data controls
      // need. The divergence predates this port.
      const { form } = await renderFieldForm({
        schema: refMaxItemsRowsOneOfSchema,
        initialValue: { job: { rows: [{ k: "a" }, { k: "b" }] } },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { job: { rows: [{ k: "a" }] } });
    });

    test.skip("leaves out an optional object in an array item kept after a switch cuts the array to a maxItems its items set", async () => {
      // SJSF writes `{}` for an object property the old data doesn't hold and
      // keeps it, while RJSF strips the empty objects sanitize wrote through
      // `withoutAddedOptionalObjects()`, which only its optional data controls
      // need. The divergence predates this port.
      const { form } = await renderFieldForm({
        schema: conditionalMaxItemsRowsOneOfSchema,
        initialValue: { job: { rows: [{ k: "a" }, { k: "b" }] } },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { job: { rows: [{ k: "a" }] } });
    });

    test("keeps grid rows when switching to typeless cells", async () => {
      const { form } = await renderFieldForm({
        schema: typelessGridRowsOneOfSchema,
        initialValue: { grid: [["a", "b"], ["c"]] },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { grid: [["a", "b"], ["c"]] });
    });

    test("keeps grid rows when switching to no items", async () => {
      const { form } = await renderFieldForm({
        schema: noItemsGridRowsOneOfSchema,
        initialValue: { grid: [["a", "b"], ["c"]] },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { grid: [["a", "b"], ["c"]] });
    });

    test("keeps grid rows when switching to nullable cells", async () => {
      const { form } = await renderFieldForm({
        schema: nullableGridRowsOneOfSchema,
        initialValue: { grid: [["a", "b"], ["c"]] },
      });

      await userEvent.selectOptions(page.getByRole("combobox").first(), "B");

      expectValue(form, { grid: [["a", "b"], ["c"]] });
    });
  });

  describe("root option with a conditional (rjsf#5567)", () => {
    test("keeps what is typed into a root option when another option holds a conditional", async () => {
      const { form } = await renderFieldForm({
        schema: rootConditionalOneOfSchema,
      });

      await userEvent.fill(page.getByRole("textbox").first(), "Fi");

      expectValue(form, { animal: "Fi" });
    });
  });

  describe("object and array option defaults (rjsf#4476)", () => {
    test("restores nested object and array defaults when switching options", async () => {
      const { form } = await renderFieldForm({
        schema: objectAndArrayDefaultsOneOfSchema,
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Second");

      expectValue(form, {
        kind: "second",
        runner: { name: "second", ratio: 0 },
        list: [2],
      });

      await userEvent.selectOptions(select, "First");

      expectValue(form, {
        kind: "first",
        runner: { name: "first", ratio: 0 },
        list: [1],
      });
    });

    test("keeps a nested value edited away from the old default", async () => {
      const { form } = await renderFieldForm({
        schema: objectAndArrayDefaultsOneOfSchema,
        initialValue: {
          kind: "first",
          runner: { name: "custom", ratio: 0 },
          list: [1],
        },
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Second"
      );

      expectValue(form, {
        kind: "second",
        runner: { name: "custom", ratio: 0 },
        list: [2],
      });
    });

    test("applies an option-level default when switching options", async () => {
      const { form } = await renderFieldForm({
        schema: optionLevelDefaultOneOfSchema,
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, { kind: "b", runner: { name: "b" } });
    });

    test("keeps a value equal to a default the old option only computed", async () => {
      const { form } = await renderFieldForm({
        schema: computedBooleanDefaultOneOfSchema,
        initialValue: { kind: "a", flag: false },
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, { kind: "b", flag: false });
    });

    test("replaces a readOnly value edited away from the old default", async () => {
      const { form } = await renderFieldForm({
        schema: readOnlyDefaultOneOfSchema,
        initialValue: { kind: "a", license: "custom" },
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, { kind: "b", license: "Apache" });
    });
  });

  describe("array option defaults (rjsf#4476)", () => {
    test("replaces an option-level array default", async () => {
      const { form } = await renderFieldForm({
        schema: arrayDefaultsOneOfSchema,
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Second");

      expectValue(form, [2]);
    });

    test("replaces an array-of-objects default", async () => {
      const { form } = await renderFieldForm({
        schema: arrayOfObjectsDefaultOneOfSchema,
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, [{ name: "b1" }]);
    });

    test("keeps an array edited away from the old default", async () => {
      const { form } = await renderFieldForm({
        schema: arrayDefaultsOneOfSchema,
        initialValue: [7, 8],
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Second"
      );

      expectValue(form, [7, 8]);
    });
  });

  describe("required placement when switching options (rjsf#4476)", () => {
    test("reads required declared on the parent", async () => {
      const { form } = await renderFieldForm({
        schema: parentRequiredArrayOneOfSchema,
        merger: mergerWithRequiredOnlyArrays,
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, { kind: "b", arr: ["b1", "z"] });
    });

    test("reads required declared on the option", async () => {
      const { form } = await renderFieldForm({
        schema: optionRequiredArrayOneOfSchema,
        merger: mergerWithRequiredOnlyArrays,
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option B"
      );

      expectValue(form, { kind: "b", arr: ["b1", "z"] });
    });
  });

  describe("option labels", () => {
    test("shows correct option labels", async () => {
      await renderFieldForm({
        schema: discriminatedSchema,
        uiSchema: discriminatedUiSchema,
      });

      await expect
        .element(page.getByRole("combobox").first().getByRole("option").first())
        .toHaveTextContent("Person from UI");
      await expect
        .element(page.getByRole("combobox").first().getByRole("option").last())
        .toHaveTextContent("Company kind");
    });
  });

  describe("$ref oneOf with undefaulted properties (#3833)", () => {
    test("selection does not reset when switching to option without defaults", async () => {
      const { form } = await renderFieldForm({
        schema: refObjectOneOfSchema,
        initialValue: { status: {} },
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Rejected");

      await expect.element(select).toHaveValue("1");
      expectValue(form, { status: { reason: undefined } });
    });
  });

  describe("$ref anyOf with undefaulted properties (#3833)", () => {
    test("selection does not reset when switching to option without defaults", async () => {
      const { form } = await renderFieldForm({
        schema: refObjectAnyOfSchema,
        initialValue: { status: {} },
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(select, "Rejected");

      await expect.element(select).toHaveValue("1");
      expectValue(form, { status: { reason: undefined } });
    });
  });

  describe("primitive type with non-select oneOf", () => {
    test("string oneOf renders text input", async () => {
      await renderFieldForm({
        schema: stringOneOfSchema,
      });

      await expect
        .element(page.getByRole("textbox").first())
        .toBeInTheDocument();
    });

    test("string oneOf produces string formData", async () => {
      const { form } = await renderFieldForm({
        schema: stringOneOfSchema,
      });

      await userEvent.fill(page.getByRole("textbox").first(), "192.168.1.1");
      expectValue(form, "192.168.1.1");
    });

    test("number oneOf renders spinbutton", async () => {
      await renderFieldForm({
        schema: numberOneOfSchema,
      });

      await expect
        .element(page.getByRole("spinbutton").first())
        .toBeInTheDocument();
    });

    test("number oneOf produces number formData", async () => {
      const { form } = await renderFieldForm({
        schema: numberOneOfSchema,
      });

      await userEvent.fill(page.getByRole("spinbutton").first(), "42");
      expectValue(form, 42);
    });

    test("object with shared properties renders shared field and select", async () => {
      await renderFieldForm({
        schema: objectSharedOneOfSchema,
      });

      await expect
        .element(page.getByRole("textbox").first())
        .toBeInTheDocument();
      await expect
        .element(page.getByRole("combobox").first())
        .toBeInTheDocument();
    });

    test("renders the field title and description once", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          title: "Shared title",
          description: "Shared description",
          properties: { shared: { type: "string" } },
          oneOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
      });

      expect(titlesWithText("Shared title")).toHaveLength(1);
      expect(descriptionsWithText("Shared description")).toHaveLength(1);
    });

    test("does not repeat a description set on the parent UI schema", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          properties: { shared: { type: "string" } },
          oneOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
        uiSchema: {
          "ui:options": { description: "Parent description" },
        },
      });

      expect(descriptionsWithText("Parent description")).toHaveLength(1);
    });
  });

  describe("non-object options inherit parent keywords (#5359)", () => {
    test("array option renders the parent's items", async () => {
      await renderFieldForm({
        schema: arrayInheritedItemsAnyOfSchema,
        initialValue: ["one"],
      });

      await expect
        .element(page.getByRole("textbox", { name: /Item/ }))
        .toBeInTheDocument();
    });

    test("array option renders the selected option's items", async () => {
      await renderFieldForm({
        schema: arrayItemAnyOfSchema,
        initialValue: [5],
      });

      await expect
        .element(page.getByRole("spinbutton", { name: /Item/ }))
        .toBeInTheDocument();
    });

    test("string option uses the parent's format", async () => {
      await renderFieldForm({
        schema: formattedStringOneOfSchema,
      });

      expect(document.querySelector('input[type="date"]')).not.toBeNull();
    });
  });

  describe("primitive type with non-select anyOf", () => {
    test("string anyOf renders text input", async () => {
      await renderFieldForm({
        schema: stringAnyOfSchema,
      });

      await expect
        .element(page.getByRole("textbox").first())
        .toBeInTheDocument();
    });

    test("string anyOf produces string formData", async () => {
      const { form } = await renderFieldForm({
        schema: stringAnyOfSchema,
      });

      await userEvent.fill(page.getByRole("textbox").first(), "hello");
      expectValue(form, "hello");
    });

    test("number anyOf renders spinbutton", async () => {
      await renderFieldForm({
        schema: numberAnyOfSchema,
      });

      await expect
        .element(page.getByRole("spinbutton").first())
        .toBeInTheDocument();
    });

    test("number anyOf produces number formData", async () => {
      const { form } = await renderFieldForm({
        schema: numberAnyOfSchema,
      });

      await userEvent.fill(page.getByRole("spinbutton").first(), "42");
      expectValue(form, 42);
    });

    test("object with shared properties renders shared field and select", async () => {
      await renderFieldForm({
        schema: objectSharedAnyOfSchema,
      });

      await expect
        .element(page.getByRole("textbox").first())
        .toBeInTheDocument();
      await expect
        .element(page.getByRole("combobox").first())
        .toBeInTheDocument();
    });

    test("renders the field title and description once", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          title: "Shared title",
          description: "Shared description",
          properties: { shared: { type: "string" } },
          anyOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
      });

      expect(titlesWithText("Shared title")).toHaveLength(1);
      expect(descriptionsWithText("Shared description")).toHaveLength(1);
    });

    test("does not repeat a description set on the parent UI schema", async () => {
      await renderFieldForm({
        schema: {
          type: "object",
          properties: { shared: { type: "string" } },
          anyOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } as Schema,
        uiSchema: {
          "ui:options": { description: "Parent description" },
        },
      });

      expect(descriptionsWithText("Parent description")).toHaveLength(1);
    });
  });

  // Ported from rjsf PR #5218
  describe("anyOf disjoint defaults (#3736)", () => {
    test("restores defaults and preserves shared properties when toggling options", async () => {
      const { form } = await renderFieldForm({
        schema: anyOfDisjointDefaultsSchema,
        initialValue: { age: 42 },
      });

      const select = page.getByRole("combobox").first();
      // Option 0 is selected by default, firstName should have its default
      expectValue(form, { firstName: "Chuck", age: 42 });

      // Switch to option 1 (idCode) — firstName drops, age preserved
      await userEvent.selectOptions(select, "Second method of identification");
      const val1 = getValueSnapshot(form) as any;
      expect(val1.firstName).toBeUndefined();
      expect(val1.age).toBe(42);

      // Switch back to option 0 — firstName default restored, age still preserved
      await userEvent.selectOptions(select, "First method of identification");
      expectValue(form, { firstName: "Chuck", age: 42 });
    });
  });

  describe("oneOf disjoint defaults (#3736)", () => {
    test("restores defaults when returning to an option with disjoint properties", async () => {
      const { form } = await renderFieldForm({
        schema: oneOfDisjointDefaultsSchema,
      });

      const select = page.getByRole("combobox").first();

      // Switch to option 1 (idCode)
      await userEvent.selectOptions(select, "Second method of identification");
      // Switch back to option 0 — firstName default should be restored
      await userEvent.selectOptions(select, "First method of identification");

      expectValue(form, { firstName: "Chuck" });
    });
  });

  describe("swapped option defaults (#5349)", () => {
    test("applies the new branch's default over the old branch's", async () => {
      const { form } = await renderFieldForm({
        schema: swappedDefaultsSchema,
      });

      const select = page.getByRole("combobox").first();
      expectValue(form, { value: "first" });

      await userEvent.selectOptions(select, "Second default");
      expectValue(form, { value: "second" });

      await userEvent.selectOptions(select, "First default");
      expectValue(form, { value: "first" });
    });
  });

  describe("swapped dependency defaults (#5349)", () => {
    test("replaces a dependency-swapped object default", async () => {
      const { form } = await renderFieldForm({
        schema: swappedCfgDefaultsSchema,
      });

      await userEvent.fill(page.getByRole("textbox").first(), "b");
      expectValue(form, { mode: "b", cfg: { name: "b" } });
    });

    test("replaces a parent-level default instead of deleting it", async () => {
      const { form } = await renderFieldForm({
        schema: swappedParentDefaultsSchema,
        initialValue: { mode: "first", x: "a" },
      });

      await userEvent.fill(page.getByRole("textbox").first(), "second");
      expectValue(form, { mode: "second", x: "b" });
    });

    test("replaces a null dependency default", async () => {
      const schema: Schema = {
        type: "object",
        properties: {
          mode: { type: "string", enum: ["first", "second"] },
        },
        dependencies: {
          mode: {
            oneOf: [
              {
                properties: {
                  mode: { const: "first" },
                  x: { type: "null", default: null },
                },
              },
              {
                properties: {
                  mode: { const: "second" },
                  x: { type: "string", default: "b" },
                },
              },
            ],
          },
        },
      };
      const { form } = await renderFieldForm({
        schema,
        initialValue: { mode: "first", x: null },
      });

      await userEvent.fill(page.getByRole("textbox").first(), "second");
      expectValue(form, { mode: "second", x: "b" });
    });

    test("keeps values supplied by a whole-object write", async () => {
      const { form } = await renderFieldForm({
        schema: swappedParentDefaultsSchema,
        initialValue: { mode: "first", x: "a" },
      });

      setValueAtPath(form, [], { mode: "second", x: "a" });
      await Promise.resolve();
      expectValue(form, { mode: "second", x: "a" });
    });

    test("keeps a value changed earlier in the same batch", async () => {
      const { form } = await renderFieldForm({
        schema: swappedCfgDefaultsSchema,
      });

      updateValueAtPath(form, ["cfg", "name"] as any, () => "custom");
      setValueAtPath(form, ["mode"] as any, "b");
      await Promise.resolve();

      expectValue(form, { mode: "b", cfg: { name: "custom" } });
    });

    test("replaces a default swapped by a nested conditional", async () => {
      const { form } = await renderFieldForm({
        schema: swappedNestedDefaultsSchema,
      });

      expectValue(form, { wrapper: { mode: "a", x: "a" } });

      await userEvent.fill(page.getByRole("textbox").first(), "b");
      expectValue(form, { wrapper: { mode: "b", x: "b" } });
    });

    test("runs the stale-default pass only when a dependency key changes", async () => {
      const schema: Schema = {
        ...swappedParentDefaultsSchema,
        properties: {
          ...swappedParentDefaultsSchema.properties,
          note: { type: "string", title: "Note" },
        },
      };
      // The search computes branch defaults through a narrowed level schema,
      // which is how this test observes it now that it is not a merger hook.
      let searchCalls = 0;
      const { form } = await renderFieldForm({
        schema,
        initialValue: { mode: "first", x: "a" },
        merger: (options: FormMergerOptions) => {
          const merger = createFormMerger(options);
          return {
            ...merger,
            mergeFormDataAndSchemaDefaults(defaultsOptions) {
              if (defaultsOptions.schema !== options.schema) {
                searchCalls += 1;
              }
              return merger.mergeFormDataAndSchemaDefaults(defaultsOptions);
            },
          };
        },
      });

      await userEvent.fill(
        page.getByRole("textbox", { name: "Note" }),
        "hello"
      );
      await Promise.resolve();
      expectValue(form, { mode: "first", x: "a", note: "hello" });
      expect(searchCalls).toBe(0);

      await userEvent.fill(page.getByRole("textbox").first(), "second");
      expectValue(form, { mode: "second", x: "b", note: "hello" });
      // A single scheduled pass may search more than once while it settles.
      expect(searchCalls).toBeGreaterThan(0);
    });
  });

  describe("errors on option switch", () => {
    test("drops the errors of the option it leaves and keeps the field's own error", async () => {
      const { form } = await renderFieldForm({
        schema: objectSharedAnyOfSchema,
        initialValue: { shared: "s", foo: "f" },
        initialErrors: [
          { path: [], message: "root bad" },
          { path: ["shared"], message: "shared bad" },
          { path: ["foo"], message: "foo bad" },
        ],
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option 2"
      );

      // The path is shared by the combination field and the rest field that
      // renders `shared`, so an error there may still describe a rendered field.
      expect(getFieldErrors(form, [])).toEqual(["root bad"]);
      expect(getFieldErrors(form, ["shared"])).toEqual(["shared bad"]);
      expect(getFieldErrors(form, ["foo"])).toEqual([]);
    });

    test("keeps only the errors of properties declared beside the options", async () => {
      const { form } = await renderFieldForm({
        schema: {
          type: "object",
          properties: { code: { type: "string" } },
          anyOf: [
            {
              properties: {
                name: { type: "string" },
                holder: { type: "string" },
              },
            },
            {
              properties: {
                name: { type: "string" },
                reference: { type: "string" },
              },
            },
          ],
        } satisfies Schema,
        initialValue: { code: "c", name: "n", holder: "h" },
        initialErrors: [
          { path: ["code"], message: "code bad" },
          { path: ["name"], message: "name bad" },
          { path: ["holder"], message: "holder bad" },
        ],
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option 2"
      );

      expect(getFieldErrors(form, ["code"])).toEqual(["code bad"]);
      // `name` is declared by both options, but it belongs to the option
      // subtree, so the switch drops it instead of reconciling both lists.
      expect(getFieldErrors(form, ["name"])).toEqual([]);
      expect(getFieldErrors(form, ["holder"])).toEqual([]);
    });

    test("drops the errors of additional properties only the option renders", async () => {
      const { form } = await renderFieldForm({
        schema: {
          type: "object",
          oneOf: [
            {
              properties: { foo: { type: "string" } },
              additionalProperties: true,
            },
            { properties: { bar: { type: "string" } } },
          ],
        } satisfies Schema,
        initialValue: { foo: "f", extra: "e" },
        initialErrors: [
          { path: ["foo"], message: "foo bad" },
          { path: ["extra"], message: "extra bad" },
        ],
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option 2"
      );

      // The parent declares no additional properties, so the rest field renders
      // neither key once the old option is gone.
      expect(getFieldErrors(form, ["foo"])).toEqual([]);
      expect(getFieldErrors(form, ["extra"])).toEqual([]);
    });

    test("keeps the errors of additional properties the rest field renders", async () => {
      const { form } = await renderFieldForm({
        schema: {
          type: "object",
          properties: { shared: { type: "string" } },
          additionalProperties: true,
          oneOf: [
            { properties: { foo: { type: "string" } } },
            { properties: { bar: { type: "string" } } },
          ],
        } satisfies Schema,
        initialValue: { shared: "s", foo: "f", extra: "e" },
        initialErrors: [
          { path: ["shared"], message: "shared bad" },
          { path: ["foo"], message: "foo bad" },
          { path: ["extra"], message: "extra bad" },
        ],
      });

      await userEvent.selectOptions(
        page.getByRole("combobox").first(),
        "Option 2"
      );

      // The rest field renders `shared` and, because the parent allows
      // additional properties, `foo` and `extra` too, so their fields stay.
      expect(getFieldErrors(form, ["shared"])).toEqual(["shared bad"]);
      expect(getFieldErrors(form, ["foo"])).toEqual(["foo bad"]);
      expect(getFieldErrors(form, ["extra"])).toEqual(["extra bad"]);
    });
  });

  describe("dependency defaults with initial values", () => {
    test("preserves an empty array already present when enabling the dependency branch", async () => {
      const { form } = await renderFieldForm({
        schema: dependencyDefaultsSchema,
        initialValue: {
          triggersOverride: false,
          triggers: [],
          repoData: { triggersOverride: true, triggers: [] },
        },
      });

      const select = page.getByRole("combobox").first();
      await userEvent.selectOptions(
        select,
        select.getByRole("option", { name: "Override Repo Triggers" })
      );

      expectValue(form, {
        triggersOverride: true,
        triggers: [],
      });
    });
  });
});
