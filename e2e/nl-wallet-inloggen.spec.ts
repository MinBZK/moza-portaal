import { expect, test } from "@playwright/test";

test("de NL Wallet-toelichting werkt op de gemigreerde inlogpagina", async ({
  page,
}) => {
  await page.route("**/api/nl-wallet/config", (route) =>
    route.fulfill({ json: { bevoegdheden: [] } }),
  );
  await page.goto("/inloggen/zakelijk.html?toelichting=1");
  await expect(page).toHaveURL(/\/inloggen\/zakelijk\?toelichting=1$/);

  const toelichting = page.getByRole("complementary", {
    name: "Toelichting inloggen met een wallet",
  });
  await expect(toelichting).toBeVisible();
  await expect(toelichting).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toelichting).toBeHidden();
  await page.keyboard.press("Shift+P");
  await expect(toelichting).toBeVisible();

  const [installatie] = await Promise.all([
    page.waitForEvent("popup"),
    toelichting.getByRole("link", { name: "Installatie-instructies" }).click(),
  ]);
  await expect(installatie).toHaveURL(/\/inloggen\/nl-wallet\/app$/);
  await expect(
    installatie.getByRole("heading", { name: "NL Wallet MOZa installeren" }),
  ).toBeVisible();
});

test("de NL Wallet-terugkeer zonder sessie biedt een nieuwe inlogpoging aan", async ({
  page,
}) => {
  await page.goto("/inloggen/nl-wallet/terug");
  const melding = page.getByRole("alert").filter({
    hasText: "Inloggen met NL Wallet is niet gelukt",
  });
  await expect(melding).toBeVisible();
  await melding.getByRole("link", { name: "Opnieuw proberen" }).click();
  await expect(page).toHaveURL(/\/inloggen\/zakelijk$/);
});
