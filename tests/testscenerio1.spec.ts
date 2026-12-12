import test from "../lambdatest-setup";
import { expect } from "@playwright/test";

test("Simple Form Demo - displays correct message", async ({ page }) => {
  await page.goto("https://www.lambdatest.com/selenium-playground");

  await page.getByText("Simple Form Demo").click();

  await expect(page).toHaveURL("https://www.testmuai.com/selenium-playground/simple-form-demo/");
  await page.waitForTimeout(2000);

  const message = "Welcome to LambdaTest";
  await page.locator("input[placeholder='Please enter your Message']").fill(message);
  await page.getByRole("button", { name: "Get Checked Value" }).click();


  await expect(page.locator("#message")).toHaveText(message);
});