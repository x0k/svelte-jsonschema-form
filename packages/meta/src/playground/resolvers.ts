import type { Creatable, FormResolver, FormState } from "@sjsf/form";
import { createFormResolver as basic } from "@sjsf/form/resolvers/basic";
import { createFormResolver as compat } from "@sjsf/form/resolvers/compat";

import type { PlaygroundResolver } from "./model.ts";

export const PLAYGROUND_RESOLVERS = {
  basic,
  compat,
} satisfies Record<PlaygroundResolver, Creatable<FormResolver, FormState<any>>>;
