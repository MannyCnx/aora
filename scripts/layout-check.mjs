// Temporary: checks that each auth screen's main button is visible without scrolling.
import { chromium } from "playwright";

const base = "http://localhost:8080/aora";
// Each step: the button to check on this screen, then what to tap to reach the next one.
// The local test server has no 404 fallback, so screens are reached by tapping, as a visitor would.
const pages = [
  ["/", "Continue with Email", null],
  ["/sign-in", "Sign-In", "Continue with Email"],
  ["/sign-up", "Sign-Up", "Sign Up"],
];
const sizes = [
  [360, 640],
  [360, 560],
  [390, 664],
  [412, 915],
];

const browser = await chromium.launch();
let failed = 0;
for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
  await page.goto(base + "/");
  for (const [path, label, tap] of pages) {
    if (tap) {
      await page.getByText(tap, { exact: true }).last().click();
      await page.waitForURL("**" + path);
      await page.waitForTimeout(500);
    }
    const el = page.getByText(label, { exact: true }).last();
    await el.waitFor({ timeout: 20000 });
    const box = await el.boundingBox();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    const ok = box && box.y + box.height <= h && sw <= w;
    if (!ok) failed++;
    console.log(`${ok ? "OK  " : "FAIL"} ${w}x${h} ${path} button bottom=${box ? Math.round(box.y + box.height) : "none"} scrollWidth=${sw}`);
  }
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
