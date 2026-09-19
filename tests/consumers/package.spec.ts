import { expect, test } from "@playwright/test";

for (const [name, url] of [
  ["Vite", "http://127.0.0.1:14311"],
  ["Next", "http://127.0.0.1:14312"],
]) {
  test(`${name}: installed tarball, utility overrides, refs and dialogs`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(url);
    await expect(page.getByTestId("hydration")).toHaveText("Hydrated");
    const input = page.getByLabel("Consumer input");
    await expect(input).toHaveValue("Installed from tarball");
    const reference = await page.getByTestId("style-reference").evaluate((element) => ({
      padding: getComputedStyle(element).paddingLeft,
      background: getComputedStyle(element).backgroundColor,
    }));
    await expect(input).toHaveCSS("padding-left", reference.padding);
    expect(Number.parseFloat(reference.padding)).toBe(32);
    await expect(input).toHaveCSS("background-color", reference.background);
    const headingMargin = await page
      .getByTestId("untouched-heading")
      .evaluate((element) => getComputedStyle(element).marginTop);
    expect(Number.parseFloat(headingMargin)).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Focus input" }).click();
    await expect(input).toBeFocused();
    await expect(page.getByLabel("click count")).toHaveText("1");
    await expect(page.getByRole("link", { name: "Native anchor" })).toHaveAttribute(
      "href",
      "#destination",
    );
    await page.getByRole("button", { name: "Open controlled dialog" }).click();
    await expect(page.getByRole("dialog", { name: "Packaged dialog" })).toBeVisible();
    await page.getByRole("button", { name: "Close dialog", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.getByRole("button", { name: "Open uncontrolled dialog" }).click();
    await expect(page.getByRole("dialog", { name: "Uncontrolled dialog" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    expect(errors).toEqual([]);
  });
}

test("Next server response includes component markup before hydration", async ({ request }) => {
  const response = await request.get("http://127.0.0.1:14312");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toContain("Server rendered");
  expect(html).toContain("Imported by a Server Component");
  expect(html).toContain('data-slot="starzn-input"');
  expect(html).toContain("Installed from tarball");
  expect(html).toContain('aria-label="Server icon"');
  expect(html).toContain('data-icon="sun"');
});

test("standalone icons support refs, controlled animation and reduced motion without component CSS", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("http://127.0.0.1:14311/icons.html");
  const copy = page.getByRole("button", { name: "Copy", exact: true });
  await expect(copy.locator("svg")).toHaveAttribute("width", "32");
  await expect(copy.locator("svg")).toHaveAttribute("stroke-width", "2");
  await expect(copy.locator("svg")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("img", { name: "Sync complete" })).toHaveCSS(
    "stroke",
    "rgb(8, 118, 107)",
  );
  await copy.hover();
  await expect(copy.locator(".starzn-icon-motion")).toHaveCSS("animation-name", "starzn-icon-copy");
  await page.getByRole("button", { name: "Disabled", exact: true }).hover();
  await expect(
    page.getByRole("button", { name: "Disabled", exact: true }).locator(".starzn-icon-motion"),
  ).toHaveCSS("animation-name", "none");
  const toggle = page.getByRole("button", { name: "Toggle animation" });
  await toggle.click();
  await expect(page.getByRole("status", { name: "Ref element" })).toHaveText("svg");
  const check = page.getByRole("img", { name: "Sync complete" }).locator(".starzn-icon-motion");
  const loader = page.getByRole("img", { name: "Loading" }).locator(".starzn-icon-motion");
  await expect(check).toHaveCSS("animation-name", "starzn-icon-check");
  await expect(loader).toHaveCSS("animation-iteration-count", "infinite");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(check).toHaveCSS("animation-name", "none");
  await expect(loader).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await toggle.click();
  await expect(check).toHaveCSS("animation-name", "none");
  await expect(loader).toHaveCSS("animation-name", "none");
  expect(errors).toEqual([]);
});
