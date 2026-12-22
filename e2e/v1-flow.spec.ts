import { expect, test } from "@playwright/test";

test("the DigiD flow reaches the v1 organization choice", async ({ page }) => {
  await page.goto("/v1");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "MijnOverheid Zakelijk",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Inloggen met DigiD" }).click();
  await expect(page).toHaveURL(
    /\/inloggen\/digid\/zakelijk\?vervolg=%2Fv1%2Fk\w*$/,
  );
  await expect(
    page.getByRole("heading", { name: "Hoe wilt u inloggen?" }),
  ).toBeVisible();

  await page.getByRole("link", { name: /Met de DigiD app/ }).click();
  await expect(page).toHaveURL(
    /\/inloggen\/digid-app\/zakelijk\?vervolg=%2Fv1%2Fk\w*$/,
  );
  await expect(
    page.getByRole("heading", {
      name: "Open de DigiD app en voer uw pincode in",
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("textbox", { name: "Veld 4 van 4" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Volgende" }).click();
  await expect(
    page.getByRole("heading", {
      name: "Voor welke organisatie wilt u inloggen?",
    }),
  ).toBeVisible();
});
