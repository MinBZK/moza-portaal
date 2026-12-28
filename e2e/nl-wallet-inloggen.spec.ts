import { expect, test } from "@playwright/test";

test("de NL Wallet-toelichting werkt op de gemigreerde inlogpagina", async ({
  page,
}) => {
  await page.route("**/api/nl-wallet/config", (route) =>
    route.fulfill({
      json: { bevoegdheden: [{ id: "noon", handelsnaam: "Koffiezaak Noon" }] },
    }),
  );
  await page.goto("/inloggen/zakelijk.html?toelichting=1");
  await expect(page).toHaveURL(/\/inloggen\/zakelijk\?toelichting=1$/);

  const toelichting = page.getByRole("complementary", {
    name: "Toelichting inloggen met een wallet",
  });
  await expect(toelichting).toBeVisible();
  const paneelPositie = await toelichting.boundingBox();
  const inlogPositie = await page.getByRole("main").boundingBox();
  expect(paneelPositie!.x + paneelPositie!.width).toBeLessThanOrEqual(
    inlogPositie!.x,
  );
  await expect(toelichting).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toelichting).toBeHidden();
  await page.keyboard.press("Shift+P");
  await expect(toelichting).toBeVisible();
  await expect(
    toelichting.getByRole("heading", { name: "Inloggen met een wallet" }),
  ).toBeVisible();
  await expect(
    toelichting.getByRole("button", { name: "Vorige stap" }),
  ).toBeDisabled();
  await page.keyboard.press("ArrowRight");
  await expect(
    toelichting.getByRole("heading", { name: "Zelf proberen" }),
  ).toBeVisible();
  await expect(
    toelichting.getByRole("link", { name: "Koffiezaak Noon" }),
  ).toBeVisible();
  await toelichting.getByRole("button", { name: "Volgende stap" }).click();
  await expect(
    toelichting.getByRole("heading", { name: "Attestaties in de wallet" }),
  ).toBeVisible();
  await expect(
    toelichting.getByRole("button", { name: "Volgende stap" }),
  ).toBeDisabled();
  await page.keyboard.press("ArrowLeft");

  const [installatie] = await Promise.all([
    page.waitForEvent("popup"),
    toelichting.getByRole("link", { name: "Installatie-instructies" }).click(),
  ]);
  await expect(installatie).toHaveURL(/\/inloggen\/nl-wallet\/app$/);
  await expect(
    installatie.getByRole("heading", { name: "NL Wallet MOZa installeren" }),
  ).toBeVisible();

  await page.goto("/inloggen/nl-wallet/app");
  await expect(toelichting).toBeHidden();
  await page.goto("/inloggen/zakelijk");
  await expect(
    toelichting.getByRole("heading", { name: "Inloggen met een wallet" }),
  ).toBeVisible();
  await expect(toelichting).not.toBeFocused();
  await page.keyboard.press("Shift+P");
  await expect(toelichting).toBeHidden();
  await page.reload();
  await expect(toelichting).toBeHidden();
});

test("het presentatiepaneel staat op mobiel boven de inlogkeuze", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/nl-wallet/config", (route) =>
    route.fulfill({ json: { bevoegdheden: [] } }),
  );
  await page.goto("/inloggen/zakelijk?toelichting=1");

  const paneel = page.getByRole("complementary", {
    name: "Toelichting inloggen met een wallet",
  });
  const inlogkeuze = page.getByRole("main");
  await expect(paneel).toBeVisible();
  const paneelPositie = await paneel.boundingBox();
  const inlogPositie = await inlogkeuze.boundingBox();
  expect(paneelPositie!.y + paneelPositie!.height).toBeLessThanOrEqual(
    inlogPositie!.y,
  );
});

test("de presentatiestreep blijft zichtbaar in DigiD en het portaal", async ({
  page,
}) => {
  await page.route("**/api/nl-wallet/config", (route) =>
    route.fulfill({ json: { bevoegdheden: [] } }),
  );
  await page.goto("/inloggen/zakelijk?toelichting=1");
  const paneel = page.getByRole("complementary", {
    name: "Toelichting inloggen met een wallet",
  });
  await expect(paneel).toBeVisible();
  await page.locator('a[href="/inloggen/digid/zakelijk"]').click();

  const streep = page.getByRole("complementary", {
    name: "Presentatiemodus actief",
  });
  await expect(streep).toBeVisible();
  await expect(streep).toHaveCSS("background-color", "rgb(21, 66, 115)");
  await expect(streep).toHaveCSS("width", "8px");
  await expect(paneel).toBeHidden();

  const label = streep.getByText("Shift+P toont of verbergt").locator("..");
  await expect(label).toHaveCSS("opacity", "0");
  await streep.hover();
  await expect(streep).toHaveCSS("width", "40px");
  await expect(page.locator("body")).toHaveCSS("padding-inline-start", "40px");
  await expect(label).toHaveCSS("opacity", "1");
  const sluiten = streep.getByRole("button", {
    name: "Presentatiemodus sluiten",
  });
  await expect(sluiten).toHaveCSS("opacity", "1");
  await sluiten.click();
  await expect(streep).toBeHidden();
  await page.keyboard.press("Shift+P");
  await expect(streep).toBeVisible();

  await page.getByRole("link", { name: /Met de DigiD app/ }).click();
  await expect(page).toHaveURL(/\/inloggen\/digid-app\/zakelijk/);
  await expect(streep).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Veld 4 van 4" }),
  ).toBeFocused();
  await page
    .getByRole("heading", { name: "Open de DigiD app en voer uw pincode in" })
    .click();
  await page.keyboard.press("Shift+P");
  await expect(streep).toBeHidden();
  await page.keyboard.press("Shift+P");
  await expect(streep).toBeVisible();

  await page.getByRole("button", { name: "Volgende" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: /Welkom Karin/ }),
  ).toBeVisible();
  await expect(streep).toBeVisible();

  await page
    .getByRole("navigation", { name: "Hoofdmenu" })
    .getByRole("link", { name: /Berichtenbox/ })
    .click();
  await expect(page).toHaveURL(/\/berichtenbox$/);
  await expect(streep).toBeVisible();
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

test("de presentatiebalk verschijnt ook zonder de React-bundels", async ({
  page,
}) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/inloggen/zakelijk?toelichting=1");
  await expect(
    page.getByRole("complementary", {
      name: "Toelichting inloggen met een wallet",
    }),
  ).toBeVisible();

  await page.goto("/inloggen/digid/zakelijk");
  await expect(
    page.getByRole("complementary", { name: "Presentatiemodus actief" }),
  ).toBeVisible();
});
