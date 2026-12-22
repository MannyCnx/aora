// Temporary: checks that each auth screen's main button is visible without scrolling.
import { chromium } from "playwright";

const base = "http://localhost:8080/aora";
const pages = [
  ["/", "Continue with Email"],
  ["/sign-in", "Sign-In"],
  ["/sign-up", "Sign Up"],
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
  for (const [path, label] of pages) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
    await page.goto(base + path);
    const el = page.getByText(label, { exact: true }).last();
    await el.waitFor({ timeout: 20000 });
    const box = await el.boundingBox();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    const ok = box && box.y + box.height <= h && sw <= w;
    if (!ok) failed++;
    console.log(`${ok ? "OK  " : "FAIL"} ${w}x${h} ${path} button bottom=${box ? Math.round(box.y + box.height) : "none"} scrollWidth=${sw}`);
    await page.close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
