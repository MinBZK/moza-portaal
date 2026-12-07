import { expect, test } from "@playwright/test";

test("the v1 DigiD flow reaches the selected organization's KVK details", async ({
  page,
}) => {
  await page.goto("/v1");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "MijnOverheid Zakelijk",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Inloggen met DigiD" }).click();
  await expect(
    page.getByRole("heading", { name: "Hoe wilt u inloggen?" }),
  ).toBeVisible();

  await page.getByRole("link", { name: /Met de DigiD app/ }).click();
  await expect(
    page.getByRole("heading", {
      name: "Open de DigiD-app en voer uw pincode in",
    }),
  ).toBeVisible();

  for (const [index, letter] of ["a", "b", "c", "d"].entries()) {
    const field = page.getByLabel(`Letter ${index + 1} van de koppelcode`);
    await field.fill(letter);
    await expect(field).toHaveValue(letter.toUpperCase());
  }

  await page.getByRole("button", { name: "Volgende" }).click();
  await expect(
    page.getByRole("heading", {
      name: "Voor welke organisatie wilt u inloggen?",
    }),
  ).toBeVisible();

  const organisatieLink = page.getByRole("main").getByRole("link").first();
  await expect(organisatieLink).toBeVisible();
  const href = await organisatieLink.getAttribute("href");
  const kvkNummer = href?.match(/\/v1\/kvk-gegevens\/([^/?#]+)/)?.[1];
  if (!kvkNummer) throw new Error("The organization link has no KVK number");

  await organisatieLink.click();
  await expect(page).toHaveURL(new RegExp(`/v1/kvk-gegevens/${kvkNummer}$`));
  await expect(
    page.getByRole("heading", { level: 1, name: "KVK-gegevens" }),
  ).toBeVisible();
  await expect(page.getByText(kvkNummer, { exact: true })).toBeVisible();
});
