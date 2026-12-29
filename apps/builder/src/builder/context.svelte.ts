import { addFormComponents, createFormValidator } from "@sjsf/ajv8-validator";
import type { FormValue, Schema, SchemaValue, UiSchema } from "@sjsf/form";
import { isSchemaValueDeepEqual } from "@sjsf/form/core";
import { createQuery, type Query } from "@sjsf/form/lib/task.svelte";
import {
  accepts,
  createDnd,
  createDraggable as createDndDraggable,
  createDroppable as createDndDroppable,
  itemType,
  operation,
  payloadOf,
  resolveTarget,
  sourceOf,
  type Dnd,
  type Draggable,
  type Droppable,
  type DroppableDetector,
} from "@x0k/svelte-dnd";
import * as platform from "@x0k/svelte-dnd/platforms/dom/core";
import { prepareGhostClone } from "@x0k/svelte-dnd/platforms/dom/ghost";
import { layoutRectOf } from "@x0k/svelte-dnd/platforms/dom/layout";
import { createTouchInput } from "@x0k/svelte-dnd/platforms/dom/touch";
import { autoscroll } from "@x0k/svelte-dnd/plugins/autoscroll";
import { dragScroll } from "@x0k/svelte-dnd/plugins/drag-scroll";
import { ghost } from "@x0k/svelte-dnd/plugins/ghost";
import {
  clickSuppression,
  pointerSensor,
  selectionLock,
  touchPointer,
} from "@x0k/svelte-dnd/plugins/pointer-sensor";
import { isSchemaValidator } from "meta";
import {
  themeCustomizableNodeTypes,
  themeRangeValueTypes,
  NodeType,
  normalizeBuilderValidator,
  createSandboxFiles,
  type BuilderValidator2,
  type WidgetType,
  getUseLabel,
  type NodeId,
  builderValidatorTitle,
} from "meta/builder";
import type {
  NormalizedFormPreset,
  PlaygroundIconSet,
  PlaygroundResolver,
  PlaygroundTheme,
} from "meta/playground";
import { sandboxOpen, SandboxPlatform } from "meta/sandbox";
import type { HighlighterCore } from "shiki/core";
import { createContext, flushSync, onDestroy, untrack } from "svelte";
import { toast } from "svelte-sonner";

import { addBuilderFormats } from "$lib/ajv.js";
import {
  createNode,
  type Node,
  type CustomizableNode,
  type ObjectNode,
  NODE_OPTIONS_SCHEMAS,
  NODE_OPTIONS_UI_SCHEMAS,
  type OperatorNode,
  summarizeOperator,
  OK_STATUS,
  ERROR_STATUS,
  WARNING_STATUS,
  validateNode,
  type ValidatorRegistries,
  buildSchema,
  type SchemaBuilderRegistries,
  buildUiSchema,
  type Scope,
  type SchemaBuilderContext,
  isFileNode,
  createObjectProperty,
} from "$lib/builder/index.js";
import { mergeSchemas } from "$lib/json-schema.js";
import { embedCode, highlight, type SupportedLanguage } from "$lib/shiki.js";
import { mergeUiSchemas } from "$lib/sjsf/ui-schema.js";

import {
  buildPlaygroundSchema,
  computeFields,
  type Route,
  CHECKBOXES_WIDGET_OPTIONS,
  DEFAULT_COMPONENTS,
  DEFAULT_WIDGETS,
  FILE_FIELD_MULTIPLE_MODE,
  FILE_FIELD_NATIVE_MULTIPLE_MODE,
  FILE_FIELD_NATIVE_SINGLE_MODE,
  FILE_FIELD_SINGLE_MODE,
  RADIO_WIDGET_OPTIONS,
  RouteName,
  TEXT_WIDGET_OPTIONS,
  sortPreviewFilePaths,
  parseFileNameAndExtension,
  getHighlighterLang,
} from "./model.js";
import type { NodeContext } from "./node-context.js";
import {
  themeNodeWidgetSchema,
  themeNodeWidgetUiSchema,
  THEME_NODE_OVERRIDES,
} from "./theme-schemas.js";

export const [getBuilderContext, setBuilderContext] =
  createContext<BuilderContext>();

export interface DroppableOptions<N extends Node> {
  id: string;
  accept: (node: Node) => node is N;
  onDrop: (node: N) => void;
}

export interface DraggableOptions {
  id: string;
  node: Node;
  unmount: () => void;
}

export function nodeDraggableId(nodeId: NodeId): string {
  return `node:${nodeId}`;
}

export function nodeDropZoneId(nodeId: NodeId, slot: string): string {
  return `node:${nodeId}:${slot}`;
}

export interface NodeRef {
  current: () => Node | undefined;
  update: (n: Node) => void;
}

export interface ReadonlyNodeRef {
  current: Node | undefined;
}

export interface NodeIssue {
  nodeId: NodeId;
  message: string;
}

export interface BuilderState1 {
  rootNode?: CustomizableNode;
  theme: PlaygroundTheme;
  resolver: PlaygroundResolver;
  icons: PlaygroundIconSet;
  validator: BuilderValidator2;
  ignoreWarnings: boolean;
  html5Validation: boolean;
  route: Route;
}

export interface BuilderState2 extends BuilderState1 {
  livePreview: boolean;
}

export type BuilderState = BuilderState1 | BuilderState2;

type State = BuilderState2;

const noopNodeRef: NodeRef = {
  current() {
    return undefined;
  },
  update() {},
};
const noopReadonlyNodeRef: ReadonlyNodeRef = {
  current: undefined,
};
const builderPlatform = {
  ...platform,
  ...createTouchInput(),
  layoutRectOf,
  prepareGhostClone,
};
export type BuilderPlatform = typeof builderPlatform;

export type BuilderDraggable = Draggable<Node, Node, BuilderPlatform>;
export type BuilderDroppable = Droppable<Node, Node, BuilderPlatform>;

/**
 * Matches dnd-kit's default collision detection: the pointer wins over shape
 * overlap, closest center wins among pointer hits, and shape overlap keeps
 * bouncing drags to a nearby target when the pointer leaves it.
 */
const builderCollisionDetector: DroppableDetector<Node, BuilderPlatform> = ({
  point,
  shape,
  rect,
}) => {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distance = Math.hypot(point.x - centerX, point.y - centerY);
  if (
    point.x >= rect.left &&
    point.x <= rect.right &&
    point.y >= rect.top &&
    point.y <= rect.bottom
  ) {
    return distance - 1e9;
  }
  const width =
    Math.min(shape.left + shape.width, rect.right) -
    Math.max(shape.left, rect.left);
  const height =
    Math.min(shape.top + shape.height, rect.bottom) -
    Math.max(shape.top, rect.top);
  if (width <= 0 || height <= 0) {
    return null;
  }
  const intersection = width * height;
  const ratio =
    intersection /
    (shape.width * shape.height + rect.width * rect.height - intersection);
  return 1e9 - ratio / Math.max(1, distance);
};

export class BuilderContext {
  #dnd: Dnd<Node, BuilderPlatform> = createDnd({
    platform: builderPlatform,
    resolveTarget,
    itemType: itemType<Node>(),
    plugins: [
      pointerSensor({
        clickSuppression: clickSuppression(),
        touch: touchPointer({ delay: 250 }),
        lockSelection: selectionLock(),
      }),
      ghost(),
      autoscroll(),
      dragScroll(),
    ],
  });
  #validator = createFormValidator({
    ajvPlugins: (ajv) => addFormComponents(addBuilderFormats(ajv)),
  });

  readonly #operation = $derived(operation(this.#dnd));
  readonly #draggedDraggable = $derived.by(() => {
    const op = this.#operation;
    return op === undefined ? undefined : sourceOf(op);
  });

  rootNode = $state<CustomizableNode | undefined>();

  #selectedNodeRef = $state.raw(noopNodeRef);
  readonly selectedNode = $derived.by(() => {
    try {
      return this.#selectedNodeRef.current();
    } catch {
      return undefined;
    }
  });
  #showRequired = $state.raw(true);

  #affectedNodeRef = $state.raw(noopReadonlyNodeRef);
  readonly affectedNode = $derived.by(() => {
    try {
      return this.#affectedNodeRef.current;
    } catch {
      return undefined;
    }
  });

  theme = $state.raw<PlaygroundTheme>("shadcn4");
  resolver = $state.raw<PlaygroundResolver>("basic");
  icons = $state.raw<PlaygroundIconSet>("none");
  validator = $state.raw<BuilderValidator2>(normalizeBuilderValidator("ajv8"));
  readonly availableCustomizableNodeTypes = $derived(
    themeCustomizableNodeTypes(this.theme)
  );
  readonly availableRangeValueTypes = $derived(
    themeRangeValueTypes(this.theme)
  );

  get isDragged() {
    return this.#operation !== undefined;
  }

  selectNode(nodeRef: NodeRef, showRequired: boolean) {
    this.#selectedNodeRef = nodeRef;
    this.#showRequired = showRequired;
  }

  updateSelectedNode(node: CustomizableNode) {
    this.#selectedNodeRef.update(node);
  }

  selectAffectedNode(nodeRef: ReadonlyNodeRef) {
    this.#affectedNodeRef = nodeRef;
  }

  clearSelection() {
    this.#selectedNodeRef = noopNodeRef;
    this.#affectedNodeRef = noopReadonlyNodeRef;
  }

  ignoreWarnings = $state(false);
  livePreview = $state(true);
  html5Validation = $state(false);

  private _errorsCount = $state(0);
  get errorsCount() {
    return this._errorsCount;
  }
  private _errors = $state.raw<Partial<Record<NodeId, NodeIssue[]>>>({});
  get errors() {
    return this._errors;
  }

  private _warningsCount = $state(0);
  get warningsCount() {
    return this._warningsCount;
  }
  private _warnings = $state.raw<Partial<Record<NodeId, NodeIssue[]>>>({});
  get warnings() {
    return this._warnings;
  }

  private setIssues(key: "errors" | "warnings", issues: NodeIssue[]) {
    this[`_${key}Count`] = issues.length;
    this[`_${key}`] = Object.groupBy(issues, (i) => i.nodeId);
  }

  route = $state.raw<Route>({ name: RouteName.Editor });

  #buildOutput = $state.raw<
    | {
        schema: Schema;
        propertyNames: Map<NodeId, string>;
      }
    | undefined
  >(undefined);

  readonly schema: Schema = $derived(
    this.#buildOutput?.schema ?? { type: "object" }
  );
  #uiSchemaOutput = $derived.by(() => {
    this.#buildOutput; // includes rootNode
    this.theme;
    this.resolver;
    this.validator;
    return untrack(() => {
      let fileFieldMode = 0;
      const widgets = new Set<WidgetType>();
      const uiSchema =
        this.rootNode &&
        this.#buildOutput &&
        buildUiSchema(
          {
            propertyNames: this.#buildOutput.propertyNames,
            propertiesOrder: [],
            includeSchemaMeta: isSchemaValidator(this.validator.name),
            uiComponents: (node) => {
              if (isFileNode(node)) {
                fileFieldMode |= node.options.native
                  ? node.options.multiple
                    ? FILE_FIELD_NATIVE_MULTIPLE_MODE
                    : FILE_FIELD_NATIVE_SINGLE_MODE
                  : node.options.multiple
                    ? FILE_FIELD_MULTIPLE_MODE
                    : FILE_FIELD_SINGLE_MODE;
              }
              const widget = node.options.widget as WidgetType;
              widgets.add(widget);
              const components = Object.assign(
                {} satisfies UiSchema["ui:components"],
                DEFAULT_COMPONENTS[this.resolver][node.type](node as never)
              );
              const defaultWidget = DEFAULT_WIDGETS[node.type];
              if (node.options.widget !== defaultWidget) {
                //@ts-expect-error
                components[defaultWidget] = widget;
              }
              return components;
            },
            textWidgetOptions: (params) => {
              if (Object.values(params).every((v) => v === undefined)) {
                return {};
              }
              return TEXT_WIDGET_OPTIONS[this.theme](params);
            },
            checkboxesWidgetOptions: (inline) => {
              return CHECKBOXES_WIDGET_OPTIONS[this.theme](inline);
            },
            radioWidgetOptions: (inline) => {
              return RADIO_WIDGET_OPTIONS[this.theme](inline);
            },
            useLabelOptions: ({ type, options }) => {
              const widget = options.widget as WidgetType;
              const defaultWidget = DEFAULT_WIDGETS[type];
              if (defaultWidget !== widget) {
                const useLabel = getUseLabel(this.theme, widget);
                if (getUseLabel(this.theme, defaultWidget) !== useLabel) {
                  return { useLabel };
                }
              }
              return {};
            },
          },
          this.rootNode
        );
      return { uiSchema, widgets, fileFieldMode };
    });
  });
  readonly uiSchema = $derived(this.#uiSchemaOutput.uiSchema);
  readonly uiSchemaWidgets = $derived(this.#uiSchemaOutput.widgets);
  readonly uiSchemaFileFieldMode = $derived(this.#uiSchemaOutput.fileFieldMode);

  #filesQuery: Query<
    [
      PlaygroundTheme,
      PlaygroundResolver,
      PlaygroundIconSet,
      BuilderValidator2,
      html5Validation: boolean,
      Schema,
      UiSchema,
      uiSchemaWidgets: Set<WidgetType>,
      uiSchemaFileFieldMode: number,
    ],
    Record<string, string>,
    unknown,
    Record<string, string>
  >;
  readonly files = $derived.by(() => {
    const files = this.#filesQuery.current;
    const paths = Object.keys(files);
    return sortPreviewFilePaths(paths).map((filepath) => {
      const { title, extension } = parseFileNameAndExtension(filepath);
      const lang = getHighlighterLang(extension);
      const content = files[filepath];
      return {
        filepath,
        title,
        extension,
        htmlContent: lang
          ? highlight(this.highlighter, lang, content)
          : embedCode(content),
      };
    });
  });

  constructor(private readonly highlighter: HighlighterCore) {
    onDestroy(() => {
      this.#dnd[Symbol.dispose]();
    });
    const overrides = THEME_NODE_OVERRIDES[this.theme];
    const obj = createNode(NodeType.Object, overrides) as ObjectNode;
    obj.options.title = "Form title";
    obj.properties.push(
      createObjectProperty(createNode(NodeType.String, overrides))
    );
    this.rootNode = obj;

    let cId: number;
    let lastSnap: SchemaValue | undefined;
    const queueTask = window.requestIdleCallback ?? setTimeout;
    //@ts-expect-error Safari
    const cancelTask = window.requestIdleCallback
      ? cancelIdleCallback
      : clearTimeout;
    $effect(() => {
      if (!this.livePreview) {
        return;
      }
      const snap = $state.snapshot({
        theme: this.theme,
        ignoreWarnings: this.ignoreWarnings,
        rootNode: this.rootNode,
      });
      if (isSchemaValueDeepEqual(lastSnap, snap)) {
        return;
      }
      lastSnap = snap;
      cancelTask(cId);
      cId = queueTask(() => {
        if (this.validate()) {
          this.build();
        }
      });
    });

    this.#filesQuery = createQuery({
      initialValue: {},
      deps: () => [
        this.theme,
        this.resolver,
        this.icons,
        this.validator,
        this.html5Validation,
        this.schema,
        this.uiSchema ?? {},
        this.uiSchemaWidgets,
        this.uiSchemaFileFieldMode,
      ],
      execute: (
        _,
        theme,
        resolver,
        icons,
        validator,
        html5Validation,
        schema,
        uiSchema,
        uiSchemaWidgets,
        uiSchemaFileFieldMode
      ) =>
        createSandboxFiles({
          name: "preview",
          theme,
          resolver,
          validator,
          icons,
          html5Validation,
          schema: buildPlaygroundSchema({
            schema,
            validator,
          }),
          uiSchema,
          fields: computeFields(uiSchemaWidgets, uiSchemaFileFieldMode),
          widgets: Array.from(uiSchemaWidgets),
        }),
      onFailure(err) {
        if (err.reason === "aborted") {
          return;
        }
        toast.error(
          `Files build failed: ${err.reason === "timeout" ? "timeout" : String(err.error)}`
        );
      },
    });
  }

  importState(data: State) {
    Object.assign(this, {
      ...data,
      validator: normalizeBuilderValidator(data.validator),
    });
    if (this.route.name === RouteName.Preview) {
      this.build();
    }
  }

  exportState(): State {
    return $state.snapshot({
      rootNode: this.rootNode,
      icons: this.icons,
      livePreview: this.livePreview,
      ignoreWarnings: this.ignoreWarnings,
      resolver: this.resolver,
      route: this.route,
      theme: this.theme,
      validator: this.validator,
      html5Validation: this.html5Validation,
    });
  }

  createPlaygroundSample(): Readonly<NormalizedFormPreset> {
    const validator = this.validator;
    return {
      schema: buildPlaygroundSchema({
        schema: this.schema,
        validator,
      }),
      uiSchema: JSON.stringify(this.uiSchema ?? {}),
      initialValue: "null",
      validator,
      theme: this.theme,
      resolver: this.resolver,
      icons: this.icons,
      html5Validation: this.html5Validation,
    };
  }

  createDroppable<N extends Node>(
    nodeCtx: NodeContext,
    options: DroppableOptions<N>
  ): BuilderDroppable {
    const droppable = createDndDroppable<Node, N, Node, BuilderPlatform>(
      this.#dnd,
      {
        id: options.id,
        accepts(draggable): draggable is Draggable<N, Node, BuilderPlatform> {
          return options.accept(payloadOf(draggable));
        },
        detect: builderCollisionDetector,
        disabled: () => nodeCtx.isDragged,
        onDrop({ data }) {
          flushSync(() => {
            options.onDrop(data);
          });
        },
      }
    );
    return droppable;
  }

  isDroppableReady(droppable: BuilderDroppable) {
    return (
      this.#draggedDraggable === undefined ||
      accepts(droppable, this.#draggedDraggable)
    );
  }

  createDraggable(options: DraggableOptions): BuilderDraggable {
    let nodeSnapshot: Node;
    return createDndDraggable<Node, Node, BuilderPlatform>(this.#dnd, {
      id: options.id,
      data: () => nodeSnapshot,
      onStart: () => {
        nodeSnapshot = $state.snapshot(options.node);
      },
      onBeforeDrop() {
        options.unmount();
      },
    });
  }

  nodeSchema(node: CustomizableNode) {
    const original = NODE_OPTIONS_SCHEMAS[node.type];
    const augmentation = themeNodeWidgetSchema(this.theme, node.type, node);
    return augmentation ? mergeSchemas(original, augmentation) : original;
  }

  nodeUiSchema(node: CustomizableNode) {
    const next = mergeUiSchemas(NODE_OPTIONS_UI_SCHEMAS[node.type], {
      required: {
        "ui:options": {
          layouts: {
            "object-property": {
              hidden: !this.#showRequired,
            },
          },
        },
      },
    });
    const augmentation = themeNodeWidgetUiSchema(this.theme, node.type, node);
    return augmentation ? mergeUiSchemas(next, augmentation as UiSchema) : next;
  }

  summarizeOperator(operator: OperatorNode, node: Node | undefined) {
    return summarizeOperator(
      {
        operatorStatus: (operator) =>
          (this._errors[operator.id] === undefined ? OK_STATUS : ERROR_STATUS) |
          (this._warnings[operator.id] === undefined
            ? OK_STATUS
            : WARNING_STATUS),
      },
      operator,
      node
    );
  }

  validate() {
    if (this.rootNode === undefined) {
      return false;
    }
    const registries: {
      [K in keyof ValidatorRegistries]: Array<ValidatorRegistries[K]>;
    } = {
      complementary: [],
      affectedNode: [],
      enumValueType: [],
    };
    const errors: NodeIssue[] = [];
    const warnings: NodeIssue[] = [];
    const self = this;
    validateNode(
      {
        validateCustomizableNodeOptions(node) {
          const schema = self.nodeSchema(node);
          const result = self.#validator.validateFormValue(
            schema,
            node.options as FormValue
          );
          if (result.errors) {
            errors.push({ nodeId: node.id, message: "Invalid field options" });
            console.error(result.errors);
          }
        },
        getAvailableRangeValueTypes() {
          return self.availableRangeValueTypes;
        },
        addError(node, message) {
          errors.push({ nodeId: node.id, message });
        },
        addWarning(node, message) {
          warnings.push({ nodeId: node.id, message });
        },
        push(registry, value) {
          registries[registry].push(value);
          return {
            [Symbol.dispose]: () => {
              registries[registry].pop();
            },
          };
        },
        peek(registry) {
          return registries[registry].at(-1);
        },
      },
      this.rootNode
    );
    this.setIssues("errors", errors);
    this.setIssues("warnings", warnings);
    return (
      errors.length === 0 && (this.ignoreWarnings || warnings.length === 0)
    );
  }

  build() {
    if (this.rootNode === undefined) {
      throw new Error("Root node is undefined");
    }
    const registries: {
      [K in keyof SchemaBuilderRegistries]: Array<SchemaBuilderRegistries[K]>;
    } = {
      scope: [],
      affectedNode: [],
    };
    const propertyNames = new Map<NodeId, string>();
    const ctx: SchemaBuilderContext = {
      propertyNames,
      createAndPushScope() {
        const counter = new Map<string, number>();
        const scope: Scope = {
          id({ id, options: { title: str } }) {
            let count = counter.get(str) ?? 0;
            const v = count === 0 ? str : `${str}_${count}`;
            counter.set(str, count + 1);
            propertyNames.set(id, v);
            return v;
          },
        };
        return Object.assign(scope, ctx.push("scope", scope));
      },
      push(registry, value) {
        registries[registry].push(value);
        return {
          [Symbol.dispose]() {
            registries[registry].pop();
          },
        };
      },
      peek(registry) {
        return registries[registry].at(-1);
      },
    };
    const schema = buildSchema(ctx, this.rootNode);
    this.#buildOutput = {
      propertyNames,
      schema,
    };
  }

  highlight(lang: SupportedLanguage, str: string) {
    return highlight(this.highlighter, lang, str);
  }

  openSandbox(platform: SandboxPlatform) {
    const name = `Builder (${this.theme}, ${builderValidatorTitle(this.validator)})`;
    const files = this.#filesQuery.current;
    return sandboxOpen({ name, platform, files });
  }
}
