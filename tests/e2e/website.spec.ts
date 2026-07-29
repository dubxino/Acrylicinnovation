import { expect, test } from "@playwright/test";

const serviceRoutes = [
  ["acrylic-display-manufacturing", "Acrylic Display Manufacturing"],
  ["signage-solutions", "Signage Solutions"],
  ["exhibition-displays", "Exhibition Displays and Stands"],
  ["acrylic-bending-moulding", "Acrylic Bending and Moulding"],
  ["joinery-works", "Joinery Works"],
  ["promotional-items", "Promotional Items"],
  ["maintenance-services", "Maintenance Services"],
] as const;

test("desktop navigation reaches the services page", async ({ page }) => {
  await page.goto("/");

  const primaryNavigation = page.getByRole("navigation", {
    name: "Primary navigation",
  });
  await expect(
    page.getByRole("heading", { level: 1, name: /Precision fabrication/i }),
  ).toBeVisible();
  await primaryNavigation.getByRole("link", { name: "Services" }).click();

  await expect(page).toHaveURL(/\/services$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Fabrication services shaped around commercial applications.",
    }),
  ).toBeVisible();
});

test("mobile menu supports focus management and Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.locator(
    'button[aria-controls="mobile-navigation"]',
  );

  await expect(trigger).toHaveAccessibleName("Open navigation menu");
  await trigger.click();

  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    mobileNavigation.getByRole("link", { name: "Home" }),
  ).toBeFocused();

  await page.keyboard.press("Escape");

  await expect(mobileNavigation).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toHaveAccessibleName("Open navigation menu");
});

test("valid enquiry redirects to the thank-you page without a live backend", async ({
  page,
}) => {
  await page.route("**/api/enquiries", async (route) => {
    const request = route.request();
    const payload = request.postDataJSON() as Record<string, unknown>;
    expect(payload).not.toHaveProperty("recipient");
    expect(payload).not.toHaveProperty("subject");
    expect(payload).toMatchObject({
      sourcePage: "/contact",
      consent: true,
    });

    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, reference: "PW-123" }),
    });
  });
  await page.goto("/contact");

  await page.getByLabel(/Full name/i).fill("Aman Shah");
  await page.getByLabel(/Email/i).fill("aman@example.com");
  await page.getByLabel(/Phone number/i).fill("+971 50 123 4567");
  await page
    .getByLabel(/Required service/i)
    .selectOption("signage-solutions");
  await page
    .getByLabel(/Project description/i)
    .fill("We need a custom acrylic reception sign.");
  await page
    .getByLabel(/I agree that Acrylic Innovations/i)
    .check();
  await page.getByRole("button", { name: "Send Enquiry" }).click();

  await expect(page).toHaveURL(/\/thank-you\?ref=PW-123$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Thank you." }),
  ).toBeVisible();
  await expect(page.getByText("PW-123")).toBeVisible();
});

for (const [slug, title] of serviceRoutes) {
  test(`renders dynamic service route: ${slug}`, async ({ page }) => {
    await page.goto(`/services/${slug}`);

    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(title.split(" ")[0], "i"));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`/services/${slug}$`),
    );
  });
}

test("metadata, sitemap, robots, and 404 routes are published correctly", async ({
  page,
  request,
}) => {
  await page.goto("/services/signage-solutions");
  await expect(page).toHaveTitle(/Custom Signage Solutions Dubai and UAE/i);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain("/services/signage-solutions");
  expect(sitemapBody).not.toContain("/thank-you");

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  const robotsBody = await robots.text();
  expect(robotsBody).toContain("Disallow: /thank-you");
  expect(robotsBody).toContain("Disallow: /api/");

  await page.goto("/route-that-does-not-exist");
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
});

test("reduced-motion preference removes decorative transforms", async ({
  page,
}) => {
  const hydrationErrors: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      message.text().toLowerCase().includes("hydrated")
    ) {
      hydrationErrors.push(message.text());
    }
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const motionElement = page.locator('[data-motion-decorative="true"]').first();
  await expect(motionElement).toBeVisible();
  await expect(motionElement).toHaveCSS("transform", "none");
  const animationDuration = await motionElement.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).animationDuration),
  );
  expect(animationDuration).toBeLessThanOrEqual(0.00001);
  expect(hydrationErrors).toEqual([]);
});

test("keyboard users can reveal and activate the skip link", async ({
  page,
}) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});
