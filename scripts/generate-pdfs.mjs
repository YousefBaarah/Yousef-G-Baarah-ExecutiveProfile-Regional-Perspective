import { chromium } from "playwright";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = "/workspace";
const jobs = [
  {
    input: path.join(root, "scripts/pdf/one-pager.html"),
    output: path.join(root, "public/assets/Yousef_Baarah_Executive_Profile_OnePage.pdf"),
  },
  {
    input: path.join(root, "scripts/pdf/resume.html"),
    output: path.join(root, "public/assets/Yousef_G_Baarah_Executive_Resume.pdf"),
  },
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const job of jobs) {
  await page.goto(pathToFileURL(job.input).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: job.output,
    format: "A4",
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
  });
  console.log("wrote", job.output);
}

await browser.close();
