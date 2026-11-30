import {
  isSchemaObject,
  SET_OF_ARRAYS_OF_SUB_SCHEMAS,
  type SubSchemasArrayKey,
} from "#lib/json-schema/index.js";
import { isRecord } from "#lib/object.js";

import { mergeAllOf, type CoreContext } from "./context.js";
import { resolveRef } from "./definitions.js";
import { getDiscriminatorFieldFromSchema } from "./discriminator.js";
import { getClosestMatchingOption } from "./matching.js";
import {
  type Schema,
  type SchemaDefinition,
  type SchemaValue,
} from "./schema.js";
import { isSchemaArrayValue, isSchemaObjectValue } from "./value.js";
import { getSubSchemaOptions } from "./xxx-of-options.js";

export type Path = Array<string | number>;
export type RPath = Readonly<Path>;

function toParts(ref: string): string[] {
  return ref
    .split("/")
    .slice(1)
    .map((s) => s.replace(/~1/g, "/").replace(/~0/g, "~"));
}

export function isPathPrefix(prefix: RPath, path: RPath) {
  return (
    prefix.length <= path.length &&
    prefix.every((part, index) => part === path[index])
  );
}

export function pathFromRef(ref: string): Path {
  if (ref === "#") {
    return [];
  }
  const parts = toParts(ref);
  let parentIsArrayOfSubSchemas = false;
  return parts.map((p) => {
    if (parentIsArrayOfSubSchemas) {
      const num = Number(p);
      if (Number.isInteger(num) && num >= 0) {
        parentIsArrayOfSubSchemas = false;
        return num;
      }
    }
    parentIsArrayOfSubSchemas = SET_OF_ARRAYS_OF_SUB_SCHEMAS.has(
      p as SubSchemasArrayKey
    );
    return p;
  });
}

export function pathFromLocation(location: string, data: unknown): Path {
  const path: Path = [];
  if (location === "") {
    return path;
  }
  const parts = toParts(location);
  let current: any = data;
  for (const p of parts) {
    if (Array.isArray(current) && /^\d+$/.test(p)) {
      const idx = Number(p);
      path.push(idx);

      current = current[idx];
    } else {
      path.push(p);

      current = current?.[p];
    }
  }
  return path;
}

export function getSchemaDefinitionByPath(
  ctx: CoreContext,
  schema: SchemaDefinition | undefined,
  path: RPath,
  value: SchemaValue | undefined
) {
  function pickSubSchema(
    schemaDefs: SchemaDefinition[],
    schema: Schema,
    path: RPath,
    value: SchemaValue | undefined
  ) {
    const index = getClosestMatchingOption(
      ctx,
      value,
      schemaDefs,
      -1,
      getDiscriminatorFieldFromSchema(schema)
    );

    const subSchema = getSchemaDefinition(schemaDefs[index], path, value);
    if (subSchema !== undefined) {
      return subSchema;
    }

    let lastBool: boolean | undefined;
    for (const subSchemaDef of schemaDefs) {
      if (!isSchemaObject(subSchemaDef)) {
        continue;
      }
      const def = getSchemaDefinition(subSchemaDef, path, value);
      if (def === undefined) {
        continue;
      }
      if (isSchemaObject(def)) {
        return def;
      }
      lastBool = def;
    }
    return lastBool;
  }

  function getSchemaDefinition(
    schema: SchemaDefinition | undefined,
    path: RPath,
    value: SchemaValue | undefined
  ): SchemaDefinition | undefined {
    for (let i = 0; i < path.length; i++) {
      if (schema === undefined || !isSchemaObject(schema)) {
        return undefined;
      }
      if (schema.$ref) {
        return getSchemaDefinition(
          resolveRef(ctx, schema.$ref),
          path.slice(i),
          value
        );
      }
      if (schema.allOf) {
        const merged = mergeAllOf(ctx, schema);
        // NOTE: In the case of merging schemas with `if/then/else`
        // keywords, `allOf` will remain in the schema, in which case
        // it is better to use the `alt` strategy.
        if (!merged.allOf) {
          return getSchemaDefinition(merged, path.slice(i), value);
        }
      }
      const alt: SchemaDefinition[] | undefined = getSubSchemaOptions(schema);
      if (alt !== undefined) {
        const subSchema = pickSubSchema(alt, schema, path.slice(i), value);
        if (subSchema !== undefined) {
          return subSchema;
        }
        // Alt schema may be mixed with normal schema so
        // no early exit here
      }
      const k = path[i]!;
      const type = typeof k;
      if (type === "number") {
        const { items, additionalItems }: Schema = schema;
        schema =
          (Array.isArray(items) ? items[k as number] : items) ??
          additionalItems;
        value = isSchemaArrayValue(value) ? value[k as number] : undefined;
        continue;
      }
      if (type === "string") {
        const {
          properties,
          patternProperties,
          additionalProperties,
          dependencies,
          then,
          else: otherwise,
        }: Schema = schema;
        schema =
          (properties && properties[k as string]) ??
          (patternProperties &&
            Object.entries(patternProperties).find(([p]) =>
              new RegExp(p).test(k as string)
            )?.[1]) ??
          additionalProperties ??
          (dependencies &&
            pickSubSchema(
              Object.values(dependencies).filter(isRecord),
              schema,
              path.slice(i),
              value
            )) ??
          ((then || otherwise) &&
            pickSubSchema(
              [then, otherwise].filter(isRecord),
              schema,
              path.slice(i),
              value
            ));
        value = isSchemaObjectValue(value) ? value[k] : undefined;
        continue;
      }
      return undefined;
    }
    return schema;
  }
  return getSchemaDefinition(schema, path, value);
}
