import { expect, test } from "@playwright/test";

const opslagSleutel = "moza-berichtenbox";
const inlogKnoppen = [
  { naam: "DigiD", knop: "Inloggen met DigiD" },
  { naam: "eHerkenning", knop: "Inloggen met eHerkenning" },
];

test.afterEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(
    (sleutel) => localStorage.removeItem(sleutel),
    opslagSleutel,
  );
  const resterendeOpslag = await page.evaluate(
    (sleutel) => localStorage.getItem(sleutel),
    opslagSleutel,
  );
  expect(resterendeOpslag).toBeNull();
});

for (const { naam, knop } of inlogKnoppen) {
  test(`inloggen met ${naam} en een bericht verwijderen`, async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "MijnOverheid Zakelijk",
      }),
    ).toBeVisible();

    await page.getByRole("link", { name: knop }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: /Welkom Karin/ }),
    ).toBeVisible();

    await page
      .getByRole("navigation", { name: "Hoofdmenu" })
      .getByRole("link", { name: /Berichtenbox/ })
      .click();
    await expect(page).toHaveURL(/\/berichtenbox$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Berichtenbox" }),
    ).toBeVisible();

    const berichtLink = page.getByRole("table").getByRole("link").first();
    await expect(berichtLink).toBeVisible();
    const onderwerp = await berichtLink.innerText();
    const href = await berichtLink.getAttribute("href");
    const berichtId = href
      ? new URL(href, "http://localhost:3000").pathname.split("/").at(-1)
      : undefined;
    if (!berichtId) throw new Error("The first message link has no message ID");

    const rij = page
      .getByRole("row")
      .filter({ has: page.locator(`a[href="/berichtenbox/${berichtId}"]`) });
    await rij.getByRole("button", { name: /Acties voor/ }).click();
    await page
      .getByRole("button", { name: "Verwijderen", exact: true })
      .click();

    await expect(
      page.getByText(`Het bericht “${onderwerp}” staat nu in de prullenbak.`),
    ).toBeVisible();
    await expect(
      page.locator(`a[href="/berichtenbox/${berichtId}"]`),
    ).toHaveCount(0);

    await page.getByRole("link", { name: /Prullenbak/ }).click();
    await expect(
      page.getByRole("table").locator(`a[href="/berichtenbox/${berichtId}"]`),
    ).toBeVisible();

    const opgeslagen = await page.evaluate((sleutel) => {
      const waarde = localStorage.getItem(sleutel);
      return waarde ? (JSON.parse(waarde) as { verwijderd?: object }) : null;
    }, opslagSleutel);
    expect(opgeslagen?.verwijderd).toHaveProperty(berichtId, true);
  });
}
