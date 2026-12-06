import { mkdir } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/#button");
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
  await page.goto("/#input");
  const input = page.getByLabel("项目名称", { exact: true });
  await input.fill("My workspace");
  await expect(input).toHaveValue("My workspace");
  await expect(page.getByText("当前输入：My workspace", { exact: true })).toBeVisible();
  await expect(page.getByLabel("联系邮箱", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel("只读演示")).toBeDisabled();
  await page.locator(".sidebar").getByRole("link", { name: "Label", exact: true }).click();
  await page.locator('label[for="workspace"]').click();
  await expect(page.locator("#workspace")).toBeFocused();
});

test("dialog traps focus, closes on Escape and restores focus", async ({ page }) => {
  await page.goto("/#dialog");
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
  await page.goto("/#dialog");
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
  await page.locator(".sidebar").getByRole("link", { name: "Dialog", exact: true }).click();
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
  await page.locator(".sidebar").getByRole("link", { name: "Dialog", exact: true }).click();
  await page.getByRole("button", { name: "编辑资料", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("background-color", "rgb(28, 32, 39)");
  await expect(page.getByRole("heading", { name: "编辑资料" })).toHaveCSS("font-size", "18px");
  await expect(page.getByRole("heading", { name: "编辑资料" })).toHaveCSS("margin", "0px");
  await expect(page.getByRole("button", { name: "保存修改", exact: true })).toHaveCSS(
    "background-color",
    "rgb(120, 214, 197)",
  );
});

test("documentation preserves demos, supports anchors and browser history", async ({ page }) => {
  await page.goto("/#input");
  const input = page.getByLabel("项目名称", { exact: true });
  await input.fill("Preserved value");
  const expand = page.getByRole("button", { name: "展开 Input 代码" });
  await expand.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".specimen-code")).toBeVisible();
  await page
    .getByRole("navigation", { name: "Input 页内目录" })
    .getByRole("link", { name: "API", exact: true })
    .click();
  await expect(page).toHaveURL(/#input-api$/);
  await expect(input).toHaveValue("Preserved value");
  await page.getByRole("button", { name: "收起 Input 代码" }).click();
  await expect(page.locator(".specimen-code")).toBeHidden();
  await expect(input).toHaveValue("Preserved value");
  await page.locator(".sidebar").getByRole("link", { name: "Button", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  await expect(page.locator("#input")).toHaveCount(0);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Input API", exact: true })).toBeVisible();
  await page.reload();
  await expect(
    page.locator(".sidebar").getByRole("link", { name: "Input", exact: true }),
  ).toHaveAttribute("aria-current", "location");
});

test("light, dark and dialog accessibility have no serious violations", async ({ page }) => {
  for (const state of ["light", "dark", "dialog"]) {
    if (state === "dark") await page.getByRole("button", { name: "切换深色主题" }).click();
    if (state === "dialog") {
      await page.locator(".sidebar").getByRole("link", { name: "Dialog", exact: true }).click();
      await page.getByRole("button", { name: "编辑资料", exact: true }).click();
    }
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
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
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
  await page.locator(".sidebar").getByRole("link", { name: "Dialog", exact: true }).click();
  await page.getByRole("button", { name: "编辑资料", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("animation-name", "none");
  await page.screenshot({ path: `.artifacts/screenshots/${info.project.name}-dialog.png` });
});
