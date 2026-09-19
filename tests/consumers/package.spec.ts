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
});
