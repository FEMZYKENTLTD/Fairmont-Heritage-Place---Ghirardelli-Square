import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/residences",
  "/experience",
  "/gallery",
  "/visit",
  "/sources",
  "/privacy",
];
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`pages, links and accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    // All imagery must work even when external network requests are unavailable.
    await page.route("https://**/*", (r) => r.abort());
    for (const route of routes) {
      await page.goto("/#" + route);
      await expect(page.locator("h1")).toHaveCount(1);
      if (route === "/")
        await expect(page.locator(".hero-content")).toHaveCSS("opacity", "1");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBeTruthy();
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toBeVisible();
        await expect
          .poll(() =>
            image.evaluate(
              (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
      const bad = await page
        .locator("a")
        .evaluateAll((links) =>
          links
            .map((l) => l.getAttribute("href"))
            .filter((h) => !h || h === "#" || h.startsWith("javascript:")),
        );
      expect(bad).toEqual([]);
    }
  });
}
test("residence filters and official destinations", async ({ page }) => {
  await page.goto("/#/residences");
  await page.getByRole("button", { name: "Two bedrooms", exact: true }).click();
  await expect(page.locator(".residence-grid article")).toHaveCount(1);
  await expect(
    page.getByRole("heading", { name: "Two-bedroom bay-view residence" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "All residences" }).click();
  await expect(page.locator(".residence-grid article")).toHaveCount(4);
  await expect(page.locator(".header-cta")).toHaveAttribute(
    "href",
    /fairmont.com/,
  );
  await page.goto("/#/visit");
  await page.getByText("Can I book on this website?", { exact: true }).click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await expect(page.locator(".contact-item a")).toHaveAttribute(
    "href",
    "tel:+14152689900",
  );
});
test("mobile menu and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "The residences" })
    .click();
  await expect(page).toHaveURL(/residences/);
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});
test("gallery filtering, lightbox, keyboard and focus restoration", async ({
  page,
}) => {
  await page.goto("/#/gallery");
  await page
    .getByRole("button", { name: "Residence living", exact: true })
    .click();
  await expect(page.locator(".gallery figure")).toHaveCount(3);
  await page
    .getByRole("button", { name: "All photographs", exact: true })
    .click();
  const opener = page.getByRole("button", {
    name: "View photograph: Historic character",
    exact: true,
  });
  await opener.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close photograph" }),
  ).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(
    "A waterfront perspective",
  );
  await page.getByRole("button", { name: "Previous photograph" }).click();
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(
    "Historic character",
  );
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(opener).toBeFocused();
});
test("directions use verified coordinates; skip link preserves route; mobile Escape closes menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/visit");
  await expect(
    page.getByRole("link", { name: /Get directions on Google Maps/ }),
  ).toHaveAttribute(
    "href",
    "https://www.google.com/maps/dir/?api=1&destination=37.8056229%2C-122.4227434",
  );
  await page.keyboard.press("Tab");
  await page.getByRole("link", { name: "Skip to content" }).press("Enter");
  await expect(page).toHaveURL(/#\/visit$/);
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});
test("image failures are visible and retry recovers", async ({ page }) => {
  let fail = true;
  await page.route("**/images/historic-exterior-*.webp", (r) =>
    fail ? r.abort() : r.continue(),
  );
  await page.goto("/");
  await expect(page.locator(".hero-photo .media-failure")).toBeVisible();
  fail = false;
  await page
    .locator(".hero-photo")
    .getByRole("button", { name: "Try again" })
    .click();
  await expect
    .poll(() =>
      page
        .locator(".hero-photo img")
        .evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
    )
    .toBe(true);
});
test("preview residence links retain the intended bedroom category", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".cards a").last().click();
  await expect(
    page.getByRole("button", { name: "Two bedrooms", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".residence-grid article")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".residence-grid article")).toHaveCount(1);
});
test("reduced motion, missing routes and runtime stability", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-content")).toHaveCSS("opacity", "1");
  await page
    .getByRole("button", { name: "A little further, a little slower" })
    .click();
  await expect(page.locator("#welcome")).toBeInViewport();
  await page.goto("/#/not-a-page");
  await expect(
    page.getByRole("heading", { name: "A little off the map." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "San Francisco",
  );
  expect(errors).toEqual([]);
});
