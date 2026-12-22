import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  { path: "/", name: "home" },
  { path: "/departments/", name: "departments" },
  { path: "/experience/", name: "experience" },
  { path: "/stores/", name: "stores" },
  { path: "/about/", name: "about" },
  { path: "/contact/", name: "contact" },
  { path: "/privacy/", name: "privacy" },
] as const;

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

const SCREENSHOT_DIR = path.resolve("test-results/screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe("routes, metadata, links, images, and console errors", () => {
  test("every route renders cleanly on direct entry and refresh with unique metadata and single H1", async ({
    page,
  }) => {
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(String(err));
    });

    for (const route of ROUTES) {
      await page.goto(route.path, { waitUntil: "networkidle" });

      // Refresh check
      await page.reload({ waitUntil: "networkidle" });

      const title = await page.title();
      expect(title.length, `title missing on ${route.path}`).toBeGreaterThan(5);
      expect(seenTitles.has(title), `duplicate title on ${route.path}`).toBe(false);
      seenTitles.add(title);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(
        description && description.length > 10,
        `description missing on ${route.path}`
      ).toBe(true);
      expect(
        seenDescriptions.has(description!),
        `duplicate description on ${route.path}`
      ).toBe(false);
      seenDescriptions.add(description!);

      const ogTitle = await page
        .locator('meta[property="og:title"]')
        .getAttribute("content");
      expect(ogTitle, `og:title missing on ${route.path}`).toBeTruthy();

      const h1Count = await page.locator("h1").count();
      expect(h1Count, `expected 1 H1 on ${route.path}`).toBe(1);

      // Wait for all images and verify they loaded
      const brokenImages = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          img.scrollIntoView();
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 4000);
            });
          }
        }
        window.scrollTo(0, 0);
        return imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") || "<no src>");
      });
      expect(brokenImages, `broken images on ${route.path}`).toEqual([]);

      // Verify internal links resolve cleanly (200)
      const internalHrefs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href") || "")
          .filter((href) => href.startsWith("/") && !href.startsWith("//"));
      });
      const uniqueHrefs = [...new Set(internalHrefs)];
      for (const href of uniqueHrefs) {
        const cleanHref = href.split("#")[0] || "/";
        const res = await page.request.get(cleanHref);
        expect(res.status(), `broken link ${href} on ${route.path}`).toBe(200);
      }
    }

    expect(consoleErrors, "console errors detected").toEqual([]);
    expect(pageErrors, "page errors detected").toEqual([]);
  });

  test("404 page returns 404 and links to Home and Stores", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("link", { name: /return home/i })).toBeVisible();
    await expect(
      page.locator("main").getByRole("link", { name: /find a store/i })
    ).toBeVisible();
  });
});

test.describe("navigation and keyboard accessibility", () => {
  test("desktop primary and footer navigation work cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Skip link keyboard test
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: /skip to main content/i });
    await expect(skipLink).toBeFocused();

    // Primary nav to Departments
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Departments" }).click();
    await expect(page).toHaveURL(/\/departments\/$/);
    await expect(
      page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Departments" })
    ).toHaveAttribute("aria-current", "page");

    // Footer link to Privacy
    await page.locator("footer").getByRole("link", { name: "Privacy" }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await expect(page.getByText(/Draft — pending approval/i).first()).toBeVisible();
  });

  test("mobile navigation drawer traps focus, locks scroll, closes on Escape and link click", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    const openBtn = page.getByRole("button", { name: /open navigation menu/i });
    await expect(openBtn).toHaveAttribute("aria-expanded", "false");
    const controlsId = await openBtn.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();

    await openBtn.click();
    await expect(openBtn).toHaveAttribute("aria-expanded", "true");
    const dialog = page.getByRole("dialog", { name: /mobile navigation/i });
    await expect(dialog).toBeVisible();

    const overflowWhileOpen = await page.evaluate(() => document.body.style.overflow);
    expect(overflowWhileOpen).toBe("hidden");

    // Ensure Tab focus remains inside the dialog
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const d = document.querySelector('[role="dialog"]');
        return Boolean(d && document.activeElement && d.contains(document.activeElement));
      });
      expect(inside).toBe(true);
    }

    // Close via Escape and verify focus returns to trigger
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(openBtn).toHaveAttribute("aria-expanded", "false");
    await expect(openBtn).toBeFocused();

    // Re-open and navigate via link
    await openBtn.click();
    await dialog.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(dialog).toBeHidden();
  });
});

test.describe("stores search and filtering", () => {
  test("search, area filter, combined filtering, live count, clear, and empty state reset", async ({
    page,
  }) => {
    await page.goto("/stores/", { waitUntil: "networkidle" });

    const status = page.getByRole("status");
    const search = page.getByLabel(/search by store name or area/i);
    const filter = page.getByLabel(/filter by area/i);

    await expect(status).toHaveText("Showing 2 stores");
    await expect(page.getByText("Demo Market A")).toBeVisible();
    await expect(page.getByText("Demo Market B")).toBeVisible();
    await expect(page.getByText("SAMPLE / DEMO DATA")).toHaveCount(2);

    // Search with extra spaces and mixed case
    await search.fill("  DEMO   market   a ");
    await expect(status).toHaveText("Showing 1 store");
    await expect(page.getByText("Demo Market A")).toBeVisible();
    await expect(page.getByText("Demo Market B")).toBeHidden();

    // Conflicting filter produces empty state
    await filter.selectOption("Sample Area 2");
    await expect(status).toHaveText("Showing 0 stores");
    await expect(page.getByText(/no matching stores found/i)).toBeVisible();

    // Reset button inside empty state restores both
    await page.getByRole("button", { name: /reset search and filter/i }).click();
    await expect(status).toHaveText("Showing 2 stores");
    await expect(search).toHaveValue("");
    await expect(filter).toHaveValue("all");

    // Area filter alone
    await filter.selectOption("Sample Area 2");
    await expect(status).toHaveText("Showing 1 store");
    await expect(page.getByText("Demo Market B")).toBeVisible();

    // Clear button resets both
    await page.getByRole("button", { name: /^clear$/i }).click();
    await expect(status).toHaveText("Showing 2 stores");
  });
});

test.describe("responsive overflow, screenshots, and axe accessibility", () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow and screenshots at ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      for (const route of ROUTES) {
        await page.goto(route.path, { waitUntil: "networkidle" });
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth + 1;
        });
        expect(
          hasOverflow,
          `horizontal overflow on ${route.path} at ${vp.width}px`
        ).toBe(false);

        // Scroll through the page so lazy-loaded images decode before fullPage capture
        await page.evaluate(async () => {
          const imgs = Array.from(document.querySelectorAll("img"));
          for (const img of imgs) {
            img.scrollIntoView({ behavior: "instant" });
            if (!img.complete) {
              await new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
                setTimeout(resolve, 4000);
              });
            }
          }
          window.scrollTo({ top: 0, behavior: "instant" });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });

        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${route.name}-${vp.width}.png`),
          fullPage: true,
        });
      }
    });
  }

  test("automated axe scan passes on every route (WCAG 2.2 AA)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const route of ROUTES) {
      await page.goto(route.path, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations,
        `axe violations on ${route.path}: ${JSON.stringify(
          results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => n.target),
          })),
          null,
          2
        )}`
      ).toEqual([]);
    }
  });
});
