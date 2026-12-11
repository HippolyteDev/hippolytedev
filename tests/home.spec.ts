import { expect, test } from "@playwright/test";

test("la page statique rend son contenu et ses styles sans JavaScript", async ({
  page,
}) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(
    "HippolyteDev | Solutions logicielles métier",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Optimisez le traitement de vos demandes et dossiers grâce à un logiciel sur mesure.",
  );
  const caseFile = page.getByRole("figure", {
    name: "Illustration d’un processus métier automatisé.",
  });
  await expect(
    caseFile.getByRole("heading", { name: "Société Durand" }),
  ).toBeVisible();
  await expect(
    caseFile
      .getByRole("list", { name: "Pièces du dossier" })
      .getByRole("listitem"),
  ).toHaveCount(3);
  await expect(caseFile.getByText("Attestation d’assurance")).toContainText(
    "Manquante",
  );
  await expect(
    caseFile.getByRole("list", { name: "Historique" }).getByRole("listitem"),
  ).toHaveCount(4);
  await expect(caseFile.getByText("Relance envoyée au client")).toBeVisible();
  await expect(caseFile.getByText("En attente de validation")).toBeVisible();
  await expect(page.locator("main > section")).toHaveCount(9);
  await expect(
    page.getByRole("link", { name: "Présenter mon besoin" }),
  ).toHaveAttribute("href", "mailto:hippolyte.devweb@gmail.com");
});

test.describe("navigation mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, javaScriptEnabled: true });

  test("le menu se ferme au clavier et après la sélection d’une ancre", async ({
    page,
  }) => {
    await page.goto("/");
    const menu = page.locator("summary").getByText("Menu");
    const navigation = page.getByRole("navigation", {
      name: "Navigation mobile",
    });

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Aller au contenu" }),
    ).toBeFocused();
    await menu.click();
    await expect(navigation).toBeVisible();
    await navigation.getByRole("link", { name: "Méthode" }).focus();
    await page.keyboard.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(menu).toBeFocused();

    await menu.click();
    await navigation.getByRole("link", { name: "Réalisations" }).click();
    await expect(page).toHaveURL(/#realisations$/);
    await expect(navigation).toBeHidden();
    await expect(
      page.getByRole("heading", { name: "Damien Joue" }),
    ).toBeInViewport();
  });
});
