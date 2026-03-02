import * as dotenv from "dotenv";
import * as fs from "node:fs";
import * as path from "node:path";
import * as readline from "node:readline";
import { discoverNewStyles } from "@/lib/discover";
import { styles } from "@/data/styles";
import type { DesignStyle } from "@/data/styles";

// ── Load environment variables ───────────────────────────────────────────
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("Error: GEMINI_API_KEY not found in .env.local");
  process.exit(1);
}

// ── Helpers ──────────────────────────────────────────────────────────────

function ask(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

function formatStyle(style: DesignStyle, index: number): string {
  return [
    `\n  ${index + 1}. ${style.name}`,
    `     Category:  ${style.category}`,
    `     Tagline:   ${style.tagline}`,
    `     ID:        ${style.id}`,
    `     Reference: ${style.referenceUrl}`,
  ].join("\n");
}

function styleToTypescript(style: DesignStyle): string {
  const esc = (s: string) =>
    s
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\n/g, "\\n")
      .replace(/\r/g, "\\r")
      .replace(/\t/g, "\\t");
  return [
    "  {",
    `    id: "${esc(style.id)}",`,
    `    name: "${esc(style.name)}",`,
    `    category: "${esc(style.category)}",`,
    `    tagline:`,
    `      "${esc(style.tagline)}",`,
    `    image: "${esc(style.image)}",`,
    `    prompt:`,
    `      "${esc(style.prompt)}",`,
    `    referenceUrl: "${esc(style.referenceUrl)}",`,
    "  },",
  ].join("\n");
}

async function captureScreenshot(
  url: string,
  outputPath: string,
): Promise<boolean> {
  // Dynamic import to avoid issues if puppeteer is not installed
  const puppeteer = await import("puppeteer");
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });
    // Ensure the output directory exists
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    await page.screenshot({ path: outputPath, type: "png" });
    console.log(`     Screenshot saved: ${outputPath}`);
    return true;
  } finally {
    await browser.close();
  }
}

function appendStyleToFile(
  filePath: string,
  style: DesignStyle,
): void {
  let content = fs.readFileSync(filePath, "utf-8");

  // Find the closing `];` and insert the new entry before it
  const closingIndex = content.lastIndexOf("];");
  if (closingIndex === -1) {
    throw new Error(`Could not find closing ]; in ${filePath}`);
  }

  const newEntry = styleToTypescript(style);
  content =
    content.slice(0, closingIndex) + newEntry + "\n" + content.slice(closingIndex);

  fs.writeFileSync(filePath, content, "utf-8");
}

// ── Main ─────────────────────────────────────────────────────────────────

async function main() {
  console.log("=== Design Style Auto-Discovery ===\n");
  console.log("Querying Gemini AI for trending frontend design styles...\n");

  const existingIds = styles.map((s) => s.id);
  const existingNames = styles.map((s) => s.name);

  let discovered: DesignStyle[];
  try {
    discovered = await discoverNewStyles(existingIds, GEMINI_API_KEY!, existingNames);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error(`Discovery failed: ${msg}`);
    process.exit(1);
  }

  if (discovered.length === 0) {
    console.log("No new styles discovered. All suggestions already exist.");
    return;
  }

  console.log(`Discovered ${discovered.length} new style(s):`);
  for (let i = 0; i < discovered.length; i++) {
    console.log(formatStyle(discovered[i], i));
  }

  console.log("\n--- Confirmation ---\n");

  const confirmed: DesignStyle[] = [];
  for (const style of discovered) {
    const answer = await ask(`  Add "${style.name}"? (y/n): `);
    if (answer === "y" || answer === "yes") {
      confirmed.push(style);
    } else {
      console.log(`     Skipped.\n`);
    }
  }

  if (confirmed.length === 0) {
    console.log("\nNo styles confirmed. Nothing to add.");
    return;
  }

  console.log(`\nProcessing ${confirmed.length} confirmed style(s)...\n`);

  const stylesFilePath = path.resolve(
    process.cwd(),
    "src/data/styles.ts",
  );
  const imagesDir = path.resolve(process.cwd(), "public/images");

  for (const style of confirmed) {
    console.log(`  Processing: ${style.name}`);

    // Capture screenshot — skip entry if screenshot fails
    const screenshotPath = path.join(imagesDir, `${style.id}.png`);
    let screenshotOk = false;
    try {
      screenshotOk = await captureScreenshot(style.referenceUrl, screenshotPath);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.warn(
        `     Warning: Screenshot failed (${msg}). Skipping this style to avoid broken images.\n`,
      );
    }

    if (!screenshotOk) {
      continue;
    }

    // Append to styles.ts
    try {
      appendStyleToFile(stylesFilePath, style);
      console.log(`     Added to styles.ts\n`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`     Error appending to styles.ts: ${msg}\n`);
    }
  }

  // Summary
  console.log("=== Summary ===");
  console.log(
    `  Added style(s) to src/data/styles.ts:`,
  );
  for (const style of confirmed) {
    console.log(`    - ${style.name} (${style.id})`);
  }
  console.log("\nDone!");
}

main().catch((error) => {
  console.error("Unexpected error:", error);
  process.exit(1);
});
