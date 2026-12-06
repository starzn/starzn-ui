import { mkdir } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("code highlighting preserves source and adapts to both themes", async ({
  page,
  context,
}, info) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const icons = page.locator("#icons");
  await expect(icons.locator(".syntax-code .token.keyword").first()).toHaveText("import");
  await page.goto("/#usage");
  await expect(page.locator("#usage .syntax-code .token.string").first()).toContainText(
    "starzn-ui",
  );
  await page.goto("/#button");
  const section = page.locator("#button");
  await section.getByRole("button", { name: "展开 Button 代码", exact: true }).click();
  const code = section.locator(".specimen-code code");
  await expect(code.locator(".token.tag, .token.class-name").first()).toBeVisible();
  await expect(code.locator(".token.attr-name").first()).toHaveText("variant");
  await section.getByRole("button", { name: "复制 Button 用法" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await code.textContent());
  await mkdir(".artifacts/screenshots", { recursive: true });
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", { name: "切换深色主题" }).click();
    await section
      .locator(".specimen-code")
      .evaluate((element) => element.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect(code.locator(".token.attr-name").first()).toHaveCSS(
      "color",
      theme === "light" ? "rgb(145, 80, 24)" : "rgb(239, 192, 143)",
    );
    await expect(code.locator(".token.attr-value").filter({ hasText: "outline" })).toHaveCSS(
      "color",
      theme === "light" ? "rgb(23, 106, 50)" : "rgb(159, 213, 170)",
    );
    await expect(code.locator(".token.attr-name").filter({ hasText: "href" })).toHaveText("href");
    await page.evaluate(() =>
      Promise.allSettled(document.getAnimations().map((animation) => animation.finished)),
    );
    const result = await new AxeBuilder({ page })
      .include("#button")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({
      path: `.artifacts/screenshots/${info.project.name}-code-${theme}.png`,
    });
  }
  await section.getByRole("link", { name: "API", exact: true }).click();
  await expect(
    section.locator(".api-example .token.tag, .api-example .token.class-name").first(),
  ).toBeVisible();
  const block = section.locator(".api-example");
  await block.focus();
  await expect(block).toBeFocused();
  expect(await block.locator("button").count()).toBe(0);
  if (info.project.name === "mobile") {
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => block.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  }
});
