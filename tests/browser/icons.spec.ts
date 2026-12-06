import { mkdir } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/#icons");
});

test("icon gallery searches, replays and copies public imports", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const section = page.locator("#icons");
  await expect(section.getByRole("button", { name: /^预览 / })).toHaveCount(12);
  await page.getByLabel("查找图标", { exact: true }).fill("复制");
  const copy = section.getByRole("button", { name: "预览 CopyIcon", exact: true });
  await expect(section.getByRole("button", { name: /^预览 / })).toHaveCount(1);
  await copy.click();
  await expect(copy.locator("svg")).toHaveAttribute("data-animation", "on");
  await expect(copy.locator(".starzn-icon-motion")).toHaveCSS("animation-name", "starzn-icon-copy");
  await copy.evaluate(async (element) => {
    await Promise.all(
      element.getAnimations({ subtree: true }).map((animation) => animation.finished),
    );
    element.addEventListener(
      "animationstart",
      () => element.setAttribute("data-replayed", "true"),
      { once: true },
    );
  });
  await copy.click();
  await expect(copy).toHaveAttribute("data-replayed", "true");
  await expect(section.getByRole("heading", { name: "CopyIcon", exact: true })).toBeVisible();
  await section.getByRole("button", { name: "复制当前图标用法" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'import { CopyIcon } from "starzn-ui/icons"',
  );
  await page.getByLabel("查找图标", { exact: true }).fill("no-match");
  await expect(section.getByText("没有找到匹配的图标，试试中文用途或英文名称。")).toBeVisible();
  await section.getByRole("button", { name: "清空搜索" }).click();
  await expect(section.getByRole("button", { name: /^预览 / })).toHaveCount(12);
});

test("icons animate on keyboard focus and state, and respect reduced motion", async ({ page }) => {
  const copy = page.getByRole("button", { name: "预览 CopyIcon", exact: true });
  await page.getByLabel("查找图标", { exact: true }).focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(copy).toBeFocused();
  await expect(copy.locator(".starzn-icon-motion")).toHaveCSS("animation-name", "starzn-icon-copy");
  const favorite = page.getByRole("button", { name: "收藏示例" });
  await expect(favorite.locator("svg")).toHaveAttribute("aria-hidden", "true");
  await favorite.click();
  await expect(favorite).toHaveAttribute("aria-pressed", "true");
  await expect(favorite.locator(".starzn-icon-motion")).toHaveCSS(
    "animation-name",
    "starzn-icon-heart",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(favorite.locator(".starzn-icon-motion")).toHaveCSS("animation-name", "none");
  await favorite.click();
  await expect(favorite.locator("svg")).toHaveAttribute("data-animation", "off");
  await page.locator("#icons").getByRole("link", { name: "API", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Icons API", exact: true })).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "animate", exact: true })).toBeVisible();
});

test("icon reference remains accessible in both themes and mobile layouts", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await mkdir(".artifacts/screenshots", { recursive: true });
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", { name: "切换深色主题" }).click();
    await page.locator("#icons").scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const result = await new AxeBuilder({ page })
      .include("#icons")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
    await page
      .locator("#icons")
      .evaluate((element) => element.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.screenshot({
      path: `.artifacts/screenshots/${info.project.name}-icons-${theme}.png`,
    });
  }
});
