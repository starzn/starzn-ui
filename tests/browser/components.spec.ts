import { mkdir } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("native buttons preserve states and loading prevents repeated actions", async ({ page }) => {
  const save = page.getByRole("button", { name: "保存示例", exact: true });
  await expect(page.getByRole("button", { name: "不可用", exact: true })).toBeDisabled();
  await expect(save).toHaveAttribute("type", "button");
  await save.click();
  await expect(save).toBeDisabled();
  await expect(save).toHaveAttribute("aria-busy", "true");
  await expect(page.getByText("示例已保存", { exact: true })).toBeVisible();
  await expect(save).toBeEnabled();
  await expect(page.getByRole("link", { name: "文本链接" })).toHaveAttribute("href", "#usage");
  await expect(page.getByRole("link", { name: "文本链接" })).toHaveCSS("color", "rgb(38, 91, 199)");
});

test("native inputs, invalid descriptions and label focus work", async ({ page }) => {
  const input = page.getByLabel("项目名称", { exact: true });
  await input.fill("My workspace");
  await expect(input).toHaveValue("My workspace");
  await expect(page.getByText("当前输入：My workspace", { exact: true })).toBeVisible();
  await expect(page.getByLabel("联系邮箱", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await page.locator('label[for="workspace"]').click();
  await expect(page.locator("#workspace")).toBeFocused();
  await expect(page.getByLabel("只读演示")).toBeDisabled();
});

test("dialog traps focus, closes on Escape and restores focus", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "编辑资料", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "编辑资料" });
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel("展示名称", { exact: true })).toBeFocused();
  for (let index = 0; index < 7; index++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("overlay dismisses by default and pending saves prevent dismiss", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "编辑资料", exact: true });
  await trigger.click();
  await page.locator('[data-slot="starzn-dialog-overlay"]').click({ position: { x: 4, y: 4 } });
  await expect(page.getByRole("dialog")).toBeHidden();
  await trigger.click();
  await page.getByLabel("展示名称", { exact: true }).fill("Updated project");
  await page.getByRole("button", { name: "保存修改", exact: true }).click();
  await expect(page.getByRole("button", { name: "保存修改", exact: true })).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.locator('[data-slot="starzn-dialog-overlay"]').click({ position: { x: 4, y: 4 } });
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByTestId("profile-name")).toHaveText("Updated project");
});

test("form validation stays in the consuming application", async ({ page }) => {
  await page.getByRole("button", { name: "编辑资料", exact: true }).click();
  await page.getByLabel("展示名称", { exact: true }).fill("   ");
  await page.getByRole("button", { name: "保存修改", exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText("请填写展示名称。");
  await expect(page.getByLabel("展示名称", { exact: true })).toBeFocused();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("theme and brand changes reach portalled dialogs", async ({ page }) => {
  await page.getByRole("button", { name: "切换深色主题" }).click();
  await page.getByRole("button", { name: "品牌色：青色" }).click();
  await expect(page.getByRole("link", { name: "文本链接" })).toHaveCSS(
    "color",
    "rgb(120, 214, 197)",
  );
  await page.getByRole("button", { name: "编辑资料", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("background-color", "rgb(28, 32, 39)");
  await expect(page.getByRole("heading", { name: "编辑资料" })).toHaveCSS("font-size", "18px");
  await expect(page.getByRole("heading", { name: "编辑资料" })).toHaveCSS("margin", "0px");
  await expect(page.getByRole("button", { name: "保存修改", exact: true })).toHaveCSS(
    "background-color",
    "rgb(120, 214, 197)",
  );
});

test("preview, code and API tabs support keyboard navigation", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const buttonSection = page.locator("#button");
  await buttonSection.getByRole("tab", { name: "预览" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(buttonSection.getByRole("tab", { name: "代码" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(buttonSection.getByRole("tabpanel")).toContainText("<Button");
  await page.keyboard.press("End");
  await expect(buttonSection.getByRole("tab", { name: "API", exact: true })).toBeFocused();
  await expect(buttonSection.getByRole("heading", { name: "Button API" })).toBeVisible();
  await expect(
    buttonSection.getByRole("rowheader", { name: "loading", exact: true }),
  ).toBeVisible();
  await buttonSection
    .getByRole("rowheader", { name: "loading", exact: true })
    .scrollIntoViewIfNeeded();
  await expect(page.locator(".sidebar").getByRole("link", { name: "Button" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.keyboard.press("ArrowRight");
  await expect(buttonSection.getByRole("tab", { name: "预览" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(buttonSection.getByRole("tab", { name: "API", exact: true })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(buttonSection.getByRole("tab", { name: "预览" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("ArrowRight");
  await buttonSection.getByRole("button", { name: "复制 Button 用法" }).click();
  await expect(buttonSection.getByRole("status")).toContainText("已复制");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("<Button");
});

test("light, dark and dialog accessibility have no serious violations", async ({ page }) => {
  for (const state of ["light", "dark", "dialog"]) {
    if (state === "dark") await page.getByRole("button", { name: "切换深色主题" }).click();
    if (state === "dialog")
      await page.getByRole("button", { name: "编辑资料", exact: true }).click();
    await page.evaluate(() =>
      Promise.allSettled(document.getAnimations().map((animation) => animation.finished)),
    );
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations,
      `${state}: ${JSON.stringify(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })))}`,
    ).toEqual([]);
  }
});

test("responsive views and reduced motion", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "主要操作", exact: true })).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await expect(page.getByRole("heading", { name: "基础组件", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await mkdir(".artifacts/screenshots", { recursive: true });
  await page.screenshot({
    path: `.artifacts/screenshots/${info.project.name}-light.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: "切换深色主题" }).click();
  await page.screenshot({
    path: `.artifacts/screenshots/${info.project.name}-dark.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: "编辑资料", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("animation-name", "none");
  await page.screenshot({ path: `.artifacts/screenshots/${info.project.name}-dialog.png` });
});
