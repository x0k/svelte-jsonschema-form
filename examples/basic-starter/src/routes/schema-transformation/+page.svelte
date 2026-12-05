<script lang="ts">
  import {
    SimpleForm,
    type Schema,
    type FormValue,
    type FormValueValidator,
    type Config,
  } from "@sjsf/form";
  import {
    createCoreContext,
    isSelectSchema,
    retrieveSchema,
    schemaHash,
    type SchemaDefinition,
  } from "@sjsf/form/core";
  import { HashedKeyCache, LRUCache } from "@sjsf/form/lib/cache";
  import {
    transformSchemaDefinition,
    isSchemaObject,
  } from "@sjsf/form/lib/json-schema";
  import { memoize, weakMemoize } from "@sjsf/form/lib/memoize";
  import { fromFactories } from "@sjsf/form/lib/resolver";
  import { omitExtraData } from "@sjsf/form/omit-extra-data";
  import { createFormResolver } from "@sjsf/form/resolvers/compat";
  import "@sjsf/form/fields/extra/enum-include";

  // https://github.com/sveltejs/svelte/issues/17220
  import * as _defaults from "#lib/sjsf/defaults.js";

  const defaults = { ..._defaults };

  const originalSchema: Schema = {
    title: "favouriteThings",
    anyOf: [
      {
        type: "object",
        properties: {
          favouriteAnimal: {
            type: "string",
          },
          favouriteColour: {
            type: "string",
          },
        },
        required: ["favouriteAnimal"],
      },
      {
        type: "object",
        properties: {
          favouriteAnimal: {
            type: "string",
          },
          favouriteColour: {
            type: "string",
          },
          favouritePerson: {
            type: "string",
          },
        },
        required: ["favouriteAnimal", "favouriteColour"],
      },
      {
        type: "object",
        properties: {
          favouritePerson: {
            type: "string",
          },
        },
        required: ["favouritePerson"],
      },
    ],
  };

  const logger = defaults.logger();
  const validator = defaults.validator<FormValue>({
    schema: originalSchema,
    logger,
  });
  const merger = defaults.merger({
    validator,
    schema: originalSchema,
    valueHandler: defaults.valueHandler,
    logger,
  });
  const ctx = createCoreContext({
    validator,
    merger,
    valueHandler: defaults.valueHandler,
    rootSchema: originalSchema,
    logger,
  });

  // Retrieved schemas are freshly allocated objects, so validators for them
  // are cached by schema hash instead of object identity.
  const getRetrievedValidator = memoize(
    new HashedKeyCache<Schema, string, FormValueValidator<FormValue>>({
      getHash: weakMemoize(new WeakMap(), schemaHash),
      store: new LRUCache({ maxSize: 10 }),
    }),
    (retrievedSchema: Schema) =>
      defaults.validator<FormValue>({ schema: retrievedSchema, logger })
  );

  const VIRTUAL_PROPERTY = "__sjsf_virtual_property";
  const toOption = (def: SchemaDefinition, index: number) =>
    (isSchemaObject(def) && def.title) || `Option ${index + 1}`;

  const schema = transformSchemaDefinition<SchemaDefinition>(
    originalSchema,
    (copy) => {
      if (typeof copy === "boolean") {
        return copy;
      }
      const altKeyword = (copy.oneOf && "oneOf") ?? (copy.anyOf && "anyOf");
      const alt = altKeyword && copy[altKeyword];
      if (!alt || isSelectSchema(ctx, copy)) {
        return copy;
      }
      const {
        [altKeyword]: _,
        properties = {},
        dependencies = {},
        required = [],
        ...rest
      } = copy;
      const options = alt.map(toOption);
      properties[VIRTUAL_PROPERTY] = {
        title: copy.title ?? "Options",
        enum: options,
        default: options[0],
      };
      dependencies[VIRTUAL_PROPERTY] = {
        oneOf: alt.map((def, i) => {
          const option: Schema = {
            properties: {
              [VIRTUAL_PROPERTY]: {
                const: toOption(def, i),
              },
            },
          };
          return typeof def === "boolean"
            ? option
            : merger.mergeSchemas(def, option);
        }),
      };
      return {
        ...rest,
        required: required.concat(VIRTUAL_PROPERTY),
        properties,
        dependencies,
      };
    }
  ) as Schema;
</script>

<SimpleForm
  {...defaults}
  resolver={createFormResolver}
  validator={{
    ...validator,
    validateFormValue(formValue) {
      const retrievedSchema = retrieveSchema(ctx, schema, formValue);
      return getRetrievedValidator(retrievedSchema).validateFormValue(
        formValue
      );
    },
  } satisfies FormValueValidator<FormValue>}
  {merger}
  {schema}
  onValid={(value) => {
    console.log(omitExtraData(ctx, value));
  }}
  extraUiOptions={fromFactories({
    hideTitle: ({ path }: Config) =>
      path.at(-1) === VIRTUAL_PROPERTY || undefined,
  })}
/>
