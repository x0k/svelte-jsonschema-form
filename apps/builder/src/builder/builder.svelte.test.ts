import { afterEach, expect, test } from "vitest";
import { cleanup, render } from "vitest-browser-svelte";
import { page, userEvent } from "vitest/browser";

import "../app.css";
import Harness from "./__test__/builder-harness.svelte";

afterEach(() => {
  cleanup();
});

function paletteItem(id: string) {
  const element = document.querySelector<HTMLElement>(
    `[data-testid="palette-item"][data-palette-id="palette:${id}"]`
  );
  if (element === null) {
    throw new Error(`Missing palette item: ${id}`);
  }
  return element;
}

function handles() {
  return Array.from(
    document.querySelectorAll<HTMLElement>('[data-testid="drag-handle"]')
  );
}

function handleIds() {
  return handles().map((handle) => handle.dataset.handleFor ?? "");
}

function handle(id: string) {
  const element = document.querySelector<HTMLElement>(
    `[data-testid="drag-handle"][data-handle-for="${id}"]`
  );
  if (element === null) {
    throw new Error(`Missing drag handle: ${id}`);
  }
  return element;
}

function headerTitles() {
  return handles().map((handle) =>
    (
      handle.parentElement?.querySelector('[data-testid="node-title"]')
        ?.textContent ?? ""
    )
      .replace(/\s+/g, " ")
      .replace(/\s*\*\s*$/, "")
      .trim()
  );
}

function indicator(dropId: string) {
  const element = document.querySelector<HTMLElement>(
    `[data-testid="drop-indicator"][data-drop-id="${dropId}"]`
  );
  if (element === null) {
    throw new Error(`Missing drop indicator: ${dropId}`);
  }
  return element;
}

function queryDropZoneByText(text: string) {
  return Array.from(
    document.querySelectorAll<HTMLElement>('[data-testid="drop-zone"]')
  ).find((element) => element.textContent?.includes(text));
}

function dropZoneByText(text: string) {
  const zone = queryDropZoneByText(text);
  if (zone === undefined) {
    throw new Error(`Missing drop zone: ${text}`);
  }
  return zone;
}

function cardById(id: string) {
  const element = document.querySelector<HTMLElement>(
    `[role="button"][data-draggable-id="${id}"]`
  );
  if (element === null) {
    throw new Error(`Missing card: ${id}`);
  }
  return element;
}

function cardByText(text: RegExp) {
  const element = Array.from(
    document.querySelectorAll<HTMLElement>('[role="button"]')
  ).find((element) => text.test(element.textContent ?? ""));
  if (element === undefined) {
    throw new Error(`Missing card: ${text}`);
  }
  return element;
}

function buttonByName(name: string) {
  const element = Array.from(
    document.querySelectorAll<HTMLElement>("button")
  ).find((element) => element.textContent?.trim() === name);
  if (element === undefined) {
    throw new Error(`Missing button: ${name}`);
  }
  return element;
}

function ghostClones() {
  return Array.from(
    document.querySelectorAll<HTMLElement>('body > [aria-hidden="true"]')
  );
}

function centerOf(element: Element) {
  element.scrollIntoView({ block: "center", inline: "center" });
  const rect = element.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

async function startDrag(source: Element) {
  const { x, y } = centerOf(source);
  await userEvent.pointer({ coords: { x, y }, keys: "[MouseLeft>]" });
  await userEvent.pointer({ coords: { x: x + 8, y } });
}

async function moveOnto(target: Element) {
  await userEvent.pointer({ coords: centerOf(target) });
}

async function moveTo(x: number, y: number) {
  await userEvent.pointer({ coords: { x, y } });
}

async function moveOffDropTargets() {
  // Unlike the full app, the test harness has no header above the builder, so
  // use the palette sidebar as a point guaranteed not to overlap a drop zone.
  await moveTo(10, 10);
}

async function releaseDrag() {
  await userEvent.pointer({ keys: "[/MouseLeft]" });
}

function rootIndicatorBefore(fieldHandleId: string) {
  const rootId = handleIds()[0];
  const fieldId = fieldHandleId.replace(/^node:/, "");
  return indicator(`${rootId}:properties:before:${fieldId}`);
}

async function addPaletteNode(kind: string) {
  const countBefore = handles().length;
  const rootId = handleIds()[0];
  const afterIndicator = indicator(`${rootId}:properties:after`);
  await startDrag(paletteItem(`node::${kind}`));
  await moveOnto(afterIndicator);
  await expect.poll(() => afterIndicator.dataset.over).toBe("true");
  await releaseDrag();
  await expect.poll(() => handles().length).toBe(countBefore + 1);
}

test("renders the builder editor", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  await expect.element(page.getByTestId("drag-handle").first()).toBeVisible();
});

test("drags a palette item to a drop indicator with ghost feedback", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  const rootId = handleIds()[0];
  const afterIndicator = indicator(`${rootId}:properties:after`);
  const numberPalette = paletteItem("node::number");
  const indicatorLine = afterIndicator.querySelector<HTMLElement>(
    '[data-testid="drop-indicator-line"]'
  );
  if (indicatorLine === null) {
    throw new Error("Missing drop indicator line");
  }

  expect(afterIndicator.dataset.over).toBe("false");
  await startDrag(numberPalette);
  await expect.poll(() => numberPalette.dataset.dragged).toBe("true");
  expect(numberPalette.className).toContain("bg-accent");
  expect(ghostClones()).toHaveLength(1);
  expect(ghostClones()[0]?.textContent).toContain("Number");
  const ghostStyle = ghostClones()[0]?.getAttribute("style") ?? "";
  expect(ghostStyle).toMatch(/position:\s*fixed/);
  expect(ghostStyle).toMatch(/pointer-events:\s*none/);

  await moveOnto(afterIndicator);
  await expect.poll(() => afterIndicator.dataset.over).toBe("true");
  expect(indicatorLine.className).not.toMatch(/\bhidden\b/);
  await releaseDrag();

  await expect.poll(() => ghostClones().length).toBe(0);
  await expect.poll(() => numberPalette.dataset.dragged).toBe("false");
  expect(numberPalette.className).not.toMatch(/(^|\s)bg-accent(\s|$)/);
  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "String field", "Number field"]);

  const ids = handleIds();
  expect(ids).toHaveLength(3);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids[0]).toBe(rootId);

  const fieldId = ids[2].replace(/^node:/, "");
  indicator(`${rootId}:properties:before:${fieldId}`);
  indicator(`${rootId}:properties:after`);
});

test("activates a drop indicator when the dragged ghost overlaps it", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  const rootId = handleIds()[0];
  const afterIndicator = indicator(`${rootId}:properties:after`);
  const numberPalette = paletteItem("node::number");

  await startDrag(numberPalette);
  const targetRect = afterIndicator.getBoundingClientRect();
  // Put the pointer just above the indicator. The palette ghost is taller
  // than that offset, so its lower edge still overlaps the target.
  const pointerY = targetRect.top - 6;
  expect(pointerY).toBeLessThan(targetRect.top);
  await moveTo(targetRect.left + targetRect.width / 2, pointerY);
  await expect.poll(() => afterIndicator.dataset.over).toBe("true");
  await releaseDrag();

  await expect.poll(() => afterIndicator.dataset.over).toBe("false");
  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "String field", "Number field"]);
});

test("reorders fields using drag handles and ignores card body drags", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  await addPaletteNode("number");
  await addPaletteNode("boolean");

  const initialIds = handleIds();
  expect(initialIds).toHaveLength(4);
  const [rootId, stringId, numberId, booleanId] = initialIds;
  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "String field", "Number field", "Boolean field"]);

  const beforeBoolean = rootIndicatorBefore(booleanId);
  await startDrag(handle(stringId));
  const draggedCard = cardById(stringId);
  await expect.poll(() => draggedCard.dataset.dragged).toBe("true");
  expect(draggedCard.className).toContain("opacity-70");
  await moveOnto(beforeBoolean);
  await expect.poll(() => beforeBoolean.dataset.over).toBe("true");
  const beforeBooleanLine = beforeBoolean.querySelector<HTMLElement>(
    '[data-testid="drop-indicator-line"]'
  );
  expect(beforeBooleanLine?.className).not.toMatch(/\bhidden\b/);
  await releaseDrag();

  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "Number field", "String field", "Boolean field"]);
  expect(handleIds()).toEqual([rootId, numberId, stringId, booleanId]);

  const beforeNumber = rootIndicatorBefore(numberId);
  await startDrag(handle(booleanId));
  await moveOnto(beforeNumber);
  await expect.poll(() => beforeNumber.dataset.over).toBe("true");
  await releaseDrag();

  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "Boolean field", "Number field", "String field"]);
  expect(handleIds()).toEqual([rootId, booleanId, numberId, stringId]);

  const rootAfter = indicator(`${rootId}:properties:after`);
  await startDrag(handle(numberId));
  await moveOnto(rootAfter);
  await expect.poll(() => rootAfter.dataset.over).toBe("true");
  await releaseDrag();

  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "Boolean field", "String field", "Number field"]);
  expect(handleIds()).toEqual([rootId, booleanId, stringId, numberId]);

  const stringCard = cardByText(/^\s*String field \* Text input\s*$/);
  await startDrag(stringCard);
  await moveOnto(rootAfter);
  expect(ghostClones()).toHaveLength(0);
  expect(rootAfter.dataset.over).toBe("false");
  await releaseDrag();

  await expect.poll(handleIds).toEqual([rootId, booleanId, stringId, numberId]);
  await expect
    .poll(headerTitles)
    .toEqual(["Form title", "Boolean field", "String field", "Number field"]);
});

test("drops into empty multi and single drop zones and preserves moved nodes", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  await addPaletteNode("object");
  await addPaletteNode("number");

  const initialIds = handleIds();
  expect(initialIds).toHaveLength(4);
  const [rootId, stringId, groupId, numberId] = initialIds;
  expect(headerTitles()).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
  ]);

  const groupZone = dropZoneByText("Drop form elements here");
  expect(groupZone.dataset.ready).toBe("true");
  expect(groupZone.dataset.over).toBe("false");
  const groupZoneId = groupZone.dataset.dropId;
  expect(groupZoneId).toMatch(/^node:.+:properties:empty$/);

  await startDrag(handle(numberId));
  expect(ghostClones()).toHaveLength(1);
  expect(ghostClones()[0]?.textContent).toContain("Number field");
  await moveOnto(groupZone);
  await expect.poll(() => groupZone.dataset.over).toBe("true");
  expect(groupZone.dataset.ready).toBe("true");
  expect(groupZone.className).toContain("border-chart-2");
  await releaseDrag();

  await expect
    .poll(() => document.querySelectorAll('[data-testid="drop-zone"]').length)
    .toBe(0);
  expect(handleIds()).toEqual([rootId, stringId, groupId, numberId]);
  const groupCard = cardById(groupId);
  expect(
    groupCard.querySelector(
      `[data-testid="drag-handle"][data-handle-for="${numberId}"]`
    )
  ).not.toBeNull();
  expect(
    groupCard.querySelector(
      `[data-testid="drop-zone"][data-drop-id="${groupZoneId}"]`
    )
  ).toBeNull();

  await addPaletteNode("array");
  expect(handles()).toHaveLength(5);
  expect(headerTitles()).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
    "List title",
  ]);

  const listZone = dropZoneByText("Drop form element here");
  expect(listZone.dataset.ready).toBe("true");
  const listZoneId = listZone.dataset.dropId;
  expect(listZoneId).toMatch(/^node:.+:item$/);

  await startDrag(paletteItem("node::number"));
  await moveOnto(listZone);
  await expect.poll(() => listZone.dataset.over).toBe("true");
  expect(listZone.dataset.ready).toBe("true");
  expect(listZone.className).toContain("border-chart-2");
  await releaseDrag();

  await expect
    .poll(() => document.querySelectorAll('[data-testid="drop-zone"]').length)
    .toBe(0);
  await expect.poll(() => handles().length).toBe(6);
  expect(headerTitles()).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
    "List title",
    "Number field",
  ]);
  expect(
    document.querySelectorAll('[data-drop-id][data-drop-id$=":item"]')
  ).toHaveLength(0);
});

test("accepts typed operators and rejects incompatible drops", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  await addPaletteNode("number");
  const numberId = handleIds()[2];

  const stringCard = cardByText(/^\s*String field \* Text input\s*$/);
  await userEvent.click(stringCard);
  const addDependency = buttonByName("Add dependency");
  await expect.poll(() => document.body.contains(addDependency)).toBe(true);
  await userEvent.click(addDependency);

  const complementLabel = Array.from(
    document.querySelectorAll<HTMLElement>("label")
  ).find((label) => /^\s*Complement\s*$/.test(label.textContent ?? ""));
  if (complementLabel === undefined) {
    throw new Error("Missing Complement label");
  }
  await userEvent.click(complementLabel);

  const predicateCard = page
    .getByRole("button", { name: /^Predicate/ })
    .first();
  await expect.element(predicateCard).toBeVisible();
  await predicateCard.click();

  const paletteIds = Array.from(
    document.querySelectorAll<HTMLElement>('[data-testid="palette-item"]')
  ).map((element) => element.dataset.paletteId);
  expect(paletteIds).toEqual([
    "palette:op::and",
    "palette:op::or",
    "palette:op::xor",
    "palette:op::not",
    "palette:op::eq",
    "palette:op::in",
    "palette:op::format",
    "palette:op::pattern",
    "palette:op::minLength",
    "palette:op::maxLength",
  ]);

  const operatorZone = dropZoneByText("Drop operator here");
  const operatorPlaceholder = operatorZone.querySelector<HTMLElement>(
    '[data-testid="drop-zone-placeholder"]'
  );
  if (operatorPlaceholder === null) {
    throw new Error("Missing operator placeholder");
  }
  expect(operatorZone.dataset.ready).toBe("true");
  expect(operatorZone.dataset.over).toBe("false");
  expect(operatorPlaceholder.className).toContain("text-foreground");

  const idsBeforeRejectedDrop = handleIds();
  await startDrag(handle(numberId));
  await moveOnto(operatorZone);
  await expect.poll(() => operatorZone.dataset.ready).toBe("false");
  expect(operatorZone.dataset.over).toBe("false");
  expect(operatorPlaceholder.className).toContain("text-muted-foreground");
  expect(operatorPlaceholder.className).not.toContain("text-foreground");
  expect(operatorZone.className).not.toContain("border-chart-2");
  await moveOffDropTargets();
  await releaseDrag();
  await expect.poll(() => ghostClones().length).toBe(0);
  await expect.poll(() => operatorZone.dataset.ready).toBe("true");
  expect(operatorPlaceholder.className).toContain("text-foreground");
  expect(handleIds()).toEqual(idsBeforeRejectedDrop);

  const eqPalette = paletteItem("op::eq");
  await startDrag(eqPalette);
  await expect.poll(() => eqPalette.dataset.dragged).toBe("true");
  expect(ghostClones()[0]?.textContent).toContain("Equal");
  await moveOnto(operatorZone);
  await expect.poll(() => operatorZone.dataset.over).toBe("true");
  expect(operatorZone.dataset.ready).toBe("true");
  expect(operatorZone.className).toContain("border-chart-2");
  expect(operatorPlaceholder.className).toContain("text-foreground");
  await releaseDrag();

  await expect.poll(() => ghostClones().length).toBe(0);
  await expect
    .poll(() => queryDropZoneByText("Drop operator here") !== undefined)
    .toBe(false);
  await expect.element(page.getByPlaceholder("Input JSON value")).toBeVisible();
  await expect.poll(headerTitles).toContain("Equal");
});

test("disables drop zones inside the dragged node subtree", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  await addPaletteNode("object");
  const ids = handleIds();
  expect(ids).toHaveLength(3);
  const [rootId, stringId, groupId] = ids;
  const beforeString = rootIndicatorBefore(stringId);
  const rootCard = cardById(rootId);

  await startDrag(handle(rootId));
  await expect.poll(() => rootCard.dataset.dragged).toBe("true");
  expect(rootCard.className).toContain("opacity-70");
  await moveOnto(beforeString);
  expect(beforeString.dataset.over).toBe("false");
  expect(
    beforeString.querySelector('[data-testid="drop-indicator-line"]')?.className
  ).toMatch(/\bhidden\b/);
  await releaseDrag();

  await expect.poll(() => ghostClones().length).toBe(0);
  await expect.poll(() => rootCard.dataset.dragged).toBe("false");
  expect(rootCard.className).not.toContain("opacity-70");
  expect(handleIds()).toEqual([rootId, stringId, groupId]);

  const groupZone = dropZoneByText("Drop form elements here");
  const groupZoneId = groupZone.dataset.dropId;
  expect(groupZoneId).toMatch(/^node:.+:properties:empty$/);

  await startDrag(handle(groupId));
  await moveOnto(groupZone);
  expect(groupZone.dataset.over).toBe("false");
  expect(groupZone.dataset.ready).toBe("false");
  expect(groupZone.className).not.toContain("border-chart-2");
  await releaseDrag();

  await expect
    .poll(() => queryDropZoneByText("Drop form elements here")?.dataset.dropId)
    .toBe(groupZoneId);
  expect(ghostClones()).toHaveLength(0);
  expect(handleIds()).toEqual([rootId, stringId, groupId]);
});

test("cancels drags without mutating the tree and resets UI state", async () => {
  await render(Harness);
  await expect.element(page.getByTestId("palette-item").first()).toBeVisible();
  const initialIds = handleIds();
  const rootId = initialIds[0];
  const afterIndicator = indicator(`${rootId}:properties:after`);

  await startDrag(paletteItem("node::number"));
  await moveOnto(afterIndicator);
  await expect.poll(() => afterIndicator.dataset.over).toBe("true");
  await moveOffDropTargets();
  await expect.poll(() => afterIndicator.dataset.over).toBe("false");
  await releaseDrag();

  expect(ghostClones()).toHaveLength(0);
  expect(handleIds()).toEqual(initialIds);
  expect(headerTitles()).toEqual(["Form title", "String field"]);

  await startDrag(handle(initialIds[1]));
  await moveOnto(afterIndicator);
  await expect.poll(() => afterIndicator.dataset.over).toBe("true");
  await moveOffDropTargets();
  await expect.poll(() => afterIndicator.dataset.over).toBe("false");
  await releaseDrag();

  expect(ghostClones()).toHaveLength(0);
  expect(handleIds()).toEqual(initialIds);
  expect(headerTitles()).toEqual(["Form title", "String field"]);
  const stringCard = cardById(initialIds[1]);
  expect(stringCard.dataset.dragged).toBe("false");
  expect(stringCard.className).not.toContain("opacity-70");
});
