import type { SchemaValue } from "@sjsf/form";
import { createDnd, itemType, resolveTarget } from "@x0k/svelte-dnd";
import * as domPlatform from "@x0k/svelte-dnd/platforms/dom/core";
import { prepareGhostClone } from "@x0k/svelte-dnd/platforms/dom/ghost";
import { layoutRectOf } from "@x0k/svelte-dnd/platforms/dom/layout";
import { ghost } from "@x0k/svelte-dnd/plugins/ghost";
import {
  clickSuppression,
  pointerSensor,
  selectionLock,
  touchPointer,
} from "@x0k/svelte-dnd/plugins/pointer-sensor";
import { createContext } from "svelte";

export function createArrayDnd() {
  return createDnd({
    platform: {
      ...domPlatform,
      layoutRectOf,
      prepareGhostClone,
    },
    resolveTarget,
    itemType: itemType<SchemaValue | undefined>(),
    plugins: [
      pointerSensor({
        clickSuppression: clickSuppression(),
        touch: touchPointer(),
        lockSelection: selectionLock(),
      }),
      ghost(),
    ],
  });
}

export type ArrayDnd = ReturnType<typeof createArrayDnd>;

export const [getArrayDnd, setArrayDnd] = createContext<ArrayDnd>();
