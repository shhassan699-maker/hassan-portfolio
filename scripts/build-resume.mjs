// Renders resume/resume.html to a text-based (ATS-readable) PDF.
// Usage: npm run resume
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = pathToFileURL(path.join(root, "resume", "resume.html")).href;
const output = path.join(root, "public", "hassan-sheikh-resume.pdf");

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
    : {},
);
const page = await browser.newPage();
await page.goto(source);
await page.emulateMedia({ media: "print" });
// The resume must stay on one page: fail the build if the content overflows.
const pageHeightPx = ((297 - 11 * 2) / 25.4) * 96;
const contentHeight = await page.evaluate(() => document.body.scrollHeight);
if (contentHeight > pageHeightPx) {
  await browser.close();
  console.error(
    `Resume is ${Math.round(contentHeight)}px tall; one A4 page fits ${Math.round(pageHeightPx)}px. Trim the content.`,
  );
  process.exit(1);
}
await page.pdf({
  path: output,
  format: "A4",
  printBackground: false,
  preferCSSPageSize: true,
  displayHeaderFooter: false,
  tagged: true,
  outline: true,
});
await browser.close();
console.log(`Resume written to ${path.relative(root, output)}`);
