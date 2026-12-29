import { expect, test, type Locator, type Page } from "@playwright/test";

const BUILDER_PATH = "/svelte-jsonschema-form/builder3/";

test.use({ viewport: { width: 1600, height: 1200 } });

test.beforeEach(async ({ page }) => {
  await page.route(/counter\.x0k\.dev/, (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/javascript",
      body: "",
    })
  );
  await page.goto(BUILDER_PATH);
  await expect(
    app(page).locator('[data-testid="palette-item"]').first()
  ).toBeVisible();
});

function app(page: Page) {
  return page.locator("#app");
}

function ghostClones(page: Page) {
  return page.locator('body > [aria-hidden="true"]');
}

function paletteItem(page: Page, id: string) {
  return app(page).locator(
    `[data-testid="palette-item"][data-palette-id="palette:${id}"]`
  );
}

function handles(page: Page) {
  return app(page).locator('[data-testid="drag-handle"]');
}

function handle(page: Page, id: string) {
  return app(page).locator(
    `[data-testid="drag-handle"][data-handle-for="${id}"]`
  );
}

function indicator(page: Page, dropId: string) {
  return app(page).locator(
    `[data-testid="drop-indicator"][data-drop-id="${dropId}"]`
  );
}

async function handleIds(page: Page) {
  return handles(page).evaluateAll((els) =>
    els.map((el) => el.getAttribute("data-handle-for") ?? "")
  );
}

async function headerTitles(page: Page) {
  return handles(page).evaluateAll((els) =>
    els.map((el) =>
      (
        el.parentElement?.querySelector('[data-testid="node-title"]')
          ?.textContent ?? ""
      )
        .replace(/\s+/g, " ")
        .replace(/\s*\*\s*$/, "")
        .trim()
    )
  );
}

async function startDrag(page: Page, source: Locator) {
  await source.scrollIntoViewIfNeeded();
  const box = await source.boundingBox();
  if (box === null) {
    throw new Error("Drag source has no bounding box");
  }
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 8, y, { steps: 4 });
}

async function moveOnto(page: Page, target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (box === null) {
    throw new Error("Drop target has no bounding box");
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, {
    steps: 20,
  });
}

async function releaseDrag(page: Page) {
  await page.mouse.up();
}

async function addPaletteNode(page: Page, kind: string) {
  const countBefore = await handles(page).count();
  const rootId = (await handleIds(page))[0];
  const afterIndicator = indicator(page, `${rootId}:properties:after`);
  await startDrag(page, paletteItem(page, `node::${kind}`));
  await moveOnto(page, afterIndicator);
  await expect(afterIndicator).toHaveAttribute("data-over", "true");
  await releaseDrag(page);
  await expect(handles(page)).toHaveCount(countBefore + 1);
}

async function rootIndicatorBefore(page: Page, fieldHandleId: string) {
  const rootId = (await handleIds(page))[0];
  const fieldId = fieldHandleId.replace(/^node:/, "");
  return indicator(page, `${rootId}:properties:before:${fieldId}`);
}

test("drags a palette item to a drop indicator with ghost feedback", async ({
  page,
}) => {
  const rootId = (await handleIds(page))[0];
  const afterIndicator = indicator(page, `${rootId}:properties:after`);
  await expect(afterIndicator).toHaveAttribute("data-over", "false");
  await expect(afterIndicator).toHaveAttribute(
    "data-drop-id",
    `${rootId}:properties:after`
  );

  const numberPalette = paletteItem(page, "node::number");
  await startDrag(page, numberPalette);
  await expect(numberPalette).toHaveAttribute("data-dragged", "true");
  await expect(numberPalette).toHaveClass(/bg-accent/);
  await expect(ghostClones(page)).toHaveCount(1);
  await expect(ghostClones(page)).toContainText("Number");
  const ghostStyle = await ghostClones(page).getAttribute("style");
  expect(ghostStyle).toMatch(/position:\s*fixed/);
  expect(ghostStyle).toMatch(/pointer-events:\s*none/);

  await moveOnto(page, afterIndicator);
  await expect(afterIndicator).toHaveAttribute("data-over", "true");
  await expect(
    afterIndicator.getByTestId("drop-indicator-line")
  ).not.toHaveClass(/\bhidden\b/);
  await releaseDrag(page);

  await expect(ghostClones(page)).toHaveCount(0);
  await expect(numberPalette).toHaveAttribute("data-dragged", "false");
  await expect(numberPalette).not.toHaveClass(/(^|\s)bg-accent(\s|$)/);
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "String field", "Number field"]);

  const ids = await handleIds(page);
  expect(ids).toHaveLength(3);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids[0]).toBe(rootId);

  const fieldId = ids[2].replace(/^node:/, "");
  await expect(
    indicator(page, `${rootId}:properties:before:${fieldId}`)
  ).toHaveCount(1);
  await expect(indicator(page, `${rootId}:properties:after`)).toHaveCount(1);
});

test("activates a drop indicator when the dragged ghost overlaps it", async ({
  page,
}) => {
  const rootId = (await handleIds(page))[0];
  const afterIndicator = indicator(page, `${rootId}:properties:after`);
  const numberPalette = paletteItem(page, "node::number");

  await startDrag(page, numberPalette);
  const targetBox = await afterIndicator.boundingBox();
  if (targetBox === null) {
    throw new Error("Drop indicator has no bounding box");
  }
  // Put the pointer just above the 8px indicator. The palette ghost is taller
  // than that offset, so its lower edge still overlaps the target.
  const pointerY = targetBox.y - 6;
  expect(pointerY).toBeLessThan(targetBox.y);
  await page.mouse.move(targetBox.x + targetBox.width / 2, pointerY, {
    steps: 20,
  });
  await expect(afterIndicator).toHaveAttribute("data-over", "true");
  await releaseDrag(page);

  await expect(afterIndicator).toHaveAttribute("data-over", "false");
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "String field", "Number field"]);
});

test("reorders fields using drag handles and ignores card body drags", async ({
  page,
}) => {
  await addPaletteNode(page, "number");
  await addPaletteNode(page, "boolean");

  const initialIds = await handleIds(page);
  expect(initialIds).toHaveLength(4);
  const [rootId, stringId, numberId, booleanId] = initialIds;
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "String field", "Number field", "Boolean field"]);

  const stringHandle = handle(page, stringId);
  const beforeBoolean = await rootIndicatorBefore(page, booleanId);
  await startDrag(page, stringHandle);
  const draggedCard = app(page).locator(
    `[role="button"][data-draggable-id="${stringId}"][data-dragged="true"]`
  );
  await expect(draggedCard.first()).toHaveClass(/opacity-70/);
  await moveOnto(page, beforeBoolean);
  await expect(beforeBoolean).toHaveAttribute("data-over", "true");
  await expect(
    beforeBoolean.getByTestId("drop-indicator-line")
  ).not.toHaveClass(/\bhidden\b/);
  await releaseDrag(page);

  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "Number field", "String field", "Boolean field"]);
  expect(await handleIds(page)).toEqual([
    rootId,
    numberId,
    stringId,
    booleanId,
  ]);

  const beforeNumber = await rootIndicatorBefore(page, numberId);
  await startDrag(page, handle(page, booleanId));
  await moveOnto(page, beforeNumber);
  await expect(beforeNumber).toHaveAttribute("data-over", "true");
  await releaseDrag(page);

  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "Boolean field", "Number field", "String field"]);
  expect(await handleIds(page)).toEqual([
    rootId,
    booleanId,
    numberId,
    stringId,
  ]);

  const rootAfter = indicator(page, `${rootId}:properties:after`);
  await startDrag(page, handle(page, numberId));
  await moveOnto(page, rootAfter);
  await expect(rootAfter).toHaveAttribute("data-over", "true");
  await releaseDrag(page);

  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "Boolean field", "String field", "Number field"]);
  expect(await handleIds(page)).toEqual([
    rootId,
    booleanId,
    stringId,
    numberId,
  ]);

  const stringCard = app(page)
    .getByRole("button")
    .filter({ hasText: /^\s*String field \* Text input\s*$/ })
    .last();
  await startDrag(page, stringCard);
  await moveOnto(page, rootAfter);
  await expect(ghostClones(page)).toHaveCount(0);
  await expect(rootAfter).toHaveAttribute("data-over", "false");
  await releaseDrag(page);

  await expect
    .poll(() => handleIds(page))
    .toEqual([rootId, booleanId, stringId, numberId]);
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "Boolean field", "String field", "Number field"]);
});

test("drops into empty multi and single drop zones and preserves moved nodes", async ({
  page,
}) => {
  await addPaletteNode(page, "object");
  await addPaletteNode(page, "number");

  const initialIds = await handleIds(page);
  expect(initialIds).toHaveLength(4);
  const [rootId, stringId, groupId, numberId] = initialIds;
  const beforeMoveTitles = await headerTitles(page);
  expect(beforeMoveTitles).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
  ]);

  const groupZone = app(page)
    .getByTestId("drop-zone")
    .filter({ hasText: "Drop form elements here" });
  await expect(groupZone).toHaveCount(1);
  await expect(groupZone).toHaveAttribute("data-ready", "true");
  await expect(groupZone).toHaveAttribute("data-over", "false");
  const groupZoneId = await groupZone.getAttribute("data-drop-id");
  expect(groupZoneId).toMatch(/^node:.+:properties:empty$/);

  await startDrag(page, handle(page, numberId));
  await expect(ghostClones(page)).toHaveCount(1);
  await expect(ghostClones(page)).toContainText("Number field");
  await moveOnto(page, groupZone);
  await expect(groupZone).toHaveAttribute("data-over", "true");
  await expect(groupZone).toHaveAttribute("data-ready", "true");
  await expect(groupZone).toHaveClass(/border-chart-2/);
  await releaseDrag(page);

  await expect(
    app(page)
      .getByTestId("drop-zone")
      .filter({ hasText: "Drop form elements here" })
  ).toHaveCount(0);
  expect(await handleIds(page)).toHaveLength(4);
  const movedIds = await handleIds(page);
  expect(movedIds).toEqual([rootId, stringId, groupId, numberId]);
  const groupCard = app(page)
    .locator(`[data-draggable-id="${groupId}"]`)
    .first();
  await expect(
    groupCard.locator(
      `[data-testid="drag-handle"][data-handle-for="${numberId}"]`
    )
  ).toHaveCount(1);
  await expect(
    groupCard.locator(
      `[data-testid="drop-zone"][data-drop-id="${groupZoneId}"]`
    )
  ).toHaveCount(0);

  await addPaletteNode(page, "array");
  await expect(handles(page)).toHaveCount(5);
  expect(await headerTitles(page)).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
    "List title",
  ]);

  const listZone = app(page)
    .getByTestId("drop-zone")
    .filter({ hasText: "Drop form element here" });
  await expect(listZone).toHaveCount(1);
  await expect(listZone).toHaveAttribute("data-ready", "true");
  const listZoneId = await listZone.getAttribute("data-drop-id");
  expect(listZoneId).toMatch(/^node:.+:item$/);

  await startDrag(page, paletteItem(page, "node::number"));
  await moveOnto(page, listZone);
  await expect(listZone).toHaveAttribute("data-over", "true");
  await expect(listZone).toHaveAttribute("data-ready", "true");
  await expect(listZone).toHaveClass(/border-chart-2/);
  await releaseDrag(page);

  await expect(
    app(page)
      .getByTestId("drop-zone")
      .filter({ hasText: "Drop form element here" })
  ).toHaveCount(0);
  await expect(handles(page)).toHaveCount(6);
  expect(await headerTitles(page)).toEqual([
    "Form title",
    "String field",
    "Group title",
    "Number field",
    "List title",
    "Number field",
  ]);
  await expect(
    app(page).locator('[data-drop-id][data-drop-id$=":item"]')
  ).toHaveCount(0);
});

test("accepts typed operators and rejects incompatible drops", async ({
  page,
}) => {
  await addPaletteNode(page, "number");
  const rootAndFields = await handleIds(page);
  const numberId = rootAndFields[2];

  const stringCard = app(page)
    .getByRole("button")
    .filter({ hasText: /^\s*String field \* Text input\s*$/ })
    .last();
  await stringCard.click();
  const addDependency = app(page).getByRole("button", {
    name: "Add dependency",
    exact: true,
  });
  await expect(addDependency).toBeVisible();
  await addDependency.click();

  await app(page)
    .locator("label")
    .filter({ hasText: /^\s*Complement\s*$/ })
    .click();
  const predicateCard = app(page)
    .getByRole("button", { name: /^Predicate/ })
    .first();
  await expect(predicateCard).toBeVisible();
  await predicateCard.click();

  const paletteIds = await app(page)
    .locator('[data-testid="palette-item"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute("data-palette-id")));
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

  const operatorZone = app(page)
    .getByTestId("drop-zone")
    .filter({ hasText: "Drop operator here" });
  const operatorPlaceholder = operatorZone.getByTestId("drop-zone-placeholder");
  await expect(operatorZone).toHaveCount(1);
  await expect(operatorZone).toHaveAttribute("data-ready", "true");
  await expect(operatorZone).toHaveAttribute("data-over", "false");
  await expect(operatorPlaceholder).toHaveClass(/text-foreground/);

  const idsBeforeRejectedDrop = await handleIds(page);
  await startDrag(page, handle(page, numberId));
  await moveOnto(page, operatorZone);
  await expect(operatorZone).toHaveAttribute("data-ready", "false");
  await expect(operatorZone).toHaveAttribute("data-over", "false");
  await expect(operatorPlaceholder).toHaveClass(/text-muted-foreground/);
  await expect(operatorPlaceholder).not.toHaveClass(/text-foreground/);
  await expect(operatorZone).not.toHaveClass(/border-chart-2/);
  await page.mouse.move(800, 30, { steps: 10 });
  await releaseDrag(page);
  await expect(ghostClones(page)).toHaveCount(0);
  await expect(operatorZone).toHaveAttribute("data-ready", "true");
  await expect(operatorPlaceholder).toHaveClass(/text-foreground/);
  expect(await handleIds(page)).toEqual(idsBeforeRejectedDrop);

  const eqPalette = paletteItem(page, "op::eq");
  await startDrag(page, eqPalette);
  await expect(eqPalette).toHaveAttribute("data-dragged", "true");
  await expect(ghostClones(page)).toContainText("Equal");
  await moveOnto(page, operatorZone);
  await expect(operatorZone).toHaveAttribute("data-ready", "true");
  await expect(operatorZone).toHaveAttribute("data-over", "true");
  await expect(operatorZone).toHaveClass(/border-chart-2/);
  await expect(operatorPlaceholder).toHaveClass(/text-foreground/);
  await releaseDrag(page);

  await expect(ghostClones(page)).toHaveCount(0);
  await expect(operatorZone).toHaveCount(0);
  await expect(app(page).getByPlaceholder("Input JSON value")).toBeVisible();
  expect(await headerTitles(page)).toContain("Equal");
});

test("disables drop zones inside the dragged node subtree", async ({
  page,
}) => {
  await addPaletteNode(page, "object");
  const ids = await handleIds(page);
  expect(ids).toHaveLength(3);
  const [rootId, stringId, groupId] = ids;
  const beforeString = await rootIndicatorBefore(page, stringId);
  const rootCard = app(page)
    .locator(`[role="button"][data-draggable-id="${rootId}"]`)
    .first();

  await startDrag(page, handle(page, rootId));
  await expect(rootCard).toHaveAttribute("data-dragged", "true");
  await expect(rootCard).toHaveClass(/opacity-70/);
  await moveOnto(page, beforeString);
  await expect(beforeString).toHaveAttribute("data-over", "false");
  await expect(beforeString.getByTestId("drop-indicator-line")).toHaveClass(
    /\bhidden\b/
  );
  await releaseDrag(page);

  await expect(ghostClones(page)).toHaveCount(0);
  await expect(rootCard).toHaveAttribute("data-dragged", "false");
  await expect(rootCard).not.toHaveClass(/opacity-70/);
  expect(await handleIds(page)).toEqual([rootId, stringId, groupId]);

  const groupZone = app(page)
    .getByTestId("drop-zone")
    .filter({ hasText: "Drop form elements here" });
  const groupZoneId = await groupZone.getAttribute("data-drop-id");
  expect(groupZoneId).toMatch(/^node:.+:properties:empty$/);
  if (groupZoneId === null) {
    throw new Error("Missing group drop zone id");
  }

  await startDrag(page, handle(page, groupId));
  await moveOnto(page, groupZone);
  await expect(groupZone).toHaveAttribute("data-over", "false");
  await expect(groupZone).toHaveAttribute("data-ready", "false");
  await expect(groupZone).not.toHaveClass(/border-chart-2/);
  await releaseDrag(page);

  await expect(groupZone).toHaveCount(1);
  await expect(groupZone).toHaveAttribute("data-drop-id", groupZoneId);
  await expect(ghostClones(page)).toHaveCount(0);
  expect(await handleIds(page)).toEqual([rootId, stringId, groupId]);
});

test("cancels drags without mutating the tree and resets UI state", async ({
  page,
}) => {
  const initialIds = await handleIds(page);
  const rootId = initialIds[0];
  const afterIndicator = indicator(page, `${rootId}:properties:after`);

  await startDrag(page, paletteItem(page, "node::number"));
  await moveOnto(page, afterIndicator);
  await expect(afterIndicator).toHaveAttribute("data-over", "true");
  await page.mouse.move(800, 30, { steps: 10 });
  await expect(afterIndicator).toHaveAttribute("data-over", "false");
  await releaseDrag(page);

  await expect(ghostClones(page)).toHaveCount(0);
  expect(await handleIds(page)).toEqual(initialIds);
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "String field"]);

  await startDrag(page, handle(page, initialIds[1]));
  await moveOnto(page, afterIndicator);
  await expect(afterIndicator).toHaveAttribute("data-over", "true");
  await page.mouse.move(800, 30, { steps: 10 });
  await expect(afterIndicator).toHaveAttribute("data-over", "false");
  await releaseDrag(page);

  await expect(ghostClones(page)).toHaveCount(0);
  expect(await handleIds(page)).toEqual(initialIds);
  await expect
    .poll(() => headerTitles(page))
    .toEqual(["Form title", "String field"]);
  const stringCard = app(page)
    .locator(`[role="button"][data-draggable-id="${initialIds[1]}"]`)
    .first();
  await expect(stringCard).toHaveAttribute("data-dragged", "false");
  await expect(stringCard).not.toHaveClass(/opacity-70/);
});
