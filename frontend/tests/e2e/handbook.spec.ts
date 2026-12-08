// Checks the student handbook lessons in Chrome. Edit with the examples. Copy for a new static guide.
import { expect, test } from "@playwright/test";

test("a student opens a lesson, flips inputs and traces the circuit", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("requestfailed", (request) => errors.push(request.url()));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.goto("/schemio-doc/index.html");
  await expect(page.locator("#vectors, #slices, #reductions")).toHaveCount(0);
  for (const [section, input, output] of [
    ["first", "open", "lamp 0"],
    ["gates", "a", "copy 1"],
    ["helpers", "left", "lamp 1"],
    ["vectors", "enable", "y[0] 0"],
    ["slices", "x[3]", "y[1] 1"],
  ]) {
    if (section === "vectors") await page.getByRole("link", { name: "Vectors", exact: true }).click();
    await page.locator(`#${section} .run`).click();
    await page.getByRole("button", { name: `Test 1: ${input} 0`, exact: true }).click();
    await expect(page.getByLabel(`Test 1: ${output}`, { exact: true })).toBeVisible();
  }
  await page.locator("#reductions .run").click();
  await expect(page).toHaveURL(/#playground$/);
  const editor = page.locator("schemio-playground");
  await editor.getByRole("button", { name: "Test 1: ready[2] 0" }).click();
  await expect(editor.getByLabel("Test 1: any 1")).toBeVisible();
  await expect(editor.getByLabel("Test 1: all 0")).toBeVisible();
  await editor.getByRole("button", { name: "Visualize test 1" }).click();
  await expect(editor.getByRole("dialog")).toBeVisible();
  expect(errors).toEqual([]);
});
