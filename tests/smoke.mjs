/**
 * End-to-end smoke tests against a running server.
 * Usage: npm run build && npm start   (in another terminal)
 *        BASE_URL=http://localhost:3000 npm test
 * Uses the Playwright library (no test runner dependency).
 */
import { createRequire } from "node:module";
import assert from "node:assert/strict";

// Resolve Playwright from the project or a global install (requires a Chromium browser).
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const results = [];
async function test(name, fn) {
  try { await fn(); results.push(["PASS", name]); }
  catch (e) { results.push(["FAIL", name, e.message.split("\n")[0]]); }
}

const browser = await chromium.launch();
const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

await test("root redirects to /en", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/");
  assert.match(p.url(), /\/en$/); await p.close();
});

await test("every page renders with h1, lang and canonical", async () => {
  const p = await desktop.newPage();
  for (const path of ["/en", "/so", "/en/about", "/en/faculties", "/en/departments", "/en/programs", "/en/courses", "/en/admissions", "/en/news", "/en/contact", "/en/student-services", "/so/programs/bsc-nursing", "/so/news/how-to-prepare-your-application", "/en/faculties/health-sciences"]) {
    const res = await p.goto(BASE + path);
    assert.equal(res.status(), 200, path);
    assert.equal(await p.locator("h1").count(), 1, `one h1 on ${path}`);
    assert.equal(await p.getAttribute("html", "lang"), path.split("/")[1], `lang on ${path}`);
    assert.ok(await p.locator('link[rel="canonical"]').count(), `canonical on ${path}`);
    assert.ok(await p.locator('link[rel="alternate"][hreflang="so"]').count(), `hreflang on ${path}`);
  }
  await p.close();
});

await test("unknown page shows localized 404", async () => {
  const p = await desktop.newPage(); const res = await p.goto(BASE + "/so/does-not-exist");
  assert.equal(res.status(), 404); await p.getByRole("heading", { name: "Bogga lama helin" }).waitFor(); await p.close();
});

await test("language switcher keeps the current page", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/en/admissions");
  await p.locator("header").getByRole("link", { name: /Soomaali/ }).first().click();
  await p.waitForURL(/\/so\/admissions$/);
  await p.getByRole("heading", { level: 1, name: "Ka bilow safarkaaga PPC" }).waitFor(); await p.close();
});

await test("academics dropdown opens, navigates and closes on Escape", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/en");
  const btn = p.getByRole("button", { name: "Academics" });
  await btn.click(); assert.equal(await btn.getAttribute("aria-expanded"), "true");
  await p.keyboard.press("Escape"); assert.equal(await btn.getAttribute("aria-expanded"), "false");
  await btn.click(); await p.getByRole("link", { name: /^Courses/ }).first().click();
  await p.waitForURL(/\/en\/courses$/); await p.close();
});

await test("programs search, filters and empty state", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/en/programs");
  await p.getByLabel("Level").selectOption("diploma");
  await p.getByText(/^\d+ results?$/).waitFor();
  const n = await p.locator("main ul li article").count();
  assert.ok(n > 0); assert.match(p.url(), /level=diploma/);
  await p.getByLabel("Search").fill("zzzz-no-match");
  await p.getByText("No results found").waitFor();
  await p.getByRole("button", { name: "Clear filters" }).first().click();
  await p.getByText(/^\d+ results$/).waitFor(); await p.close();
});

await test("courses filter by program", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/en/courses");
  await p.getByLabel("Program").selectOption("bsc-nursing");
  await p.getByText(/^\d+ results?$/).waitFor();
  assert.ok((await p.locator("main ul > li").count()) >= 1); await p.close();
});

await test("contact form validates fields", async () => {
  const p = await desktop.newPage(); await p.goto(BASE + "/en/contact");
  await p.getByRole("button", { name: "Send message" }).click();
  await p.getByText("Please enter your name.").waitFor();
  assert.equal(await p.getByLabel(/Email address/).getAttribute("aria-invalid"), "true"); await p.close();
});

await test("mobile menu opens, lists links and closes on navigation", async () => {
  const p = await mobile.newPage(); await p.goto(BASE + "/en");
  const btn = p.getByRole("button", { name: "Open menu" }); await btn.tap();
  const menu = p.locator("#mobile-menu"); await menu.waitFor();
  await menu.getByRole("link", { name: "Admissions", exact: true }).tap();
  await p.waitForURL(/\/en\/admissions$/); await menu.waitFor({ state: "hidden" }); await p.close();
});

await test("no horizontal scroll on mobile", async () => {
  const p = await mobile.newPage();
  for (const path of ["/en", "/so", "/en/about", "/en/programs", "/so/courses", "/en/contact", "/en/admissions", "/so/news", "/en/programs/bsc-nursing", "/so/faculties", "/en/departments", "/en/student-services"]) {
    await p.goto(BASE + path);
    // On a real phone, overflow widens the layout viewport and the page zooms out,
    // so compare against the device width, not window.innerWidth.
    const [inner, scroll] = await p.evaluate(() => [window.innerWidth, document.documentElement.scrollWidth]);
    assert.equal(inner, 390, `layout viewport widened on ${path}`);
    assert.ok(scroll <= 390, `horizontal scroll on ${path}`);
  }
  await p.close();
});

await test("sitemap and robots", async () => {
  const p = await desktop.newPage();
  const sm = await (await p.goto(BASE + "/sitemap.xml")).text(); assert.match(sm, /\/so\/programs\/bsc-nursing/);
  const rb = await (await p.goto(BASE + "/robots.txt")).text(); assert.match(rb, /Sitemap:/); await p.close();
});

await browser.close();
for (const r of results) console.log(r.join("  "));
const failed = results.filter((r) => r[0] === "FAIL").length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
