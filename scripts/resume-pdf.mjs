/**
 * npm run resume:pdf
 *
 * Prints the cover letter and resume to PDF with the Chrome or Edge
 * already on this computer. No extra packages.
 *
 *   public/resume.pdf                   the one on the website
 *   private/Gokul_Naga_Sai_Resume.pdf   the same, with your phone number and
 *                                       personal email (private/contact.json)
 *
 * The private/ folder is never committed. Uses the dev server if it's
 * running (port 4321); otherwise starts one for a moment.
 *
 * Content: src/data/resume.ts (resume), src/data/cover-letter.md (letter).
 */
import { spawn, execFile } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Chrome or Edge, wherever this computer keeps it (or $BROWSER).
const CANDIDATES = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/microsoft-edge",
].filter(Boolean);
const browser = CANDIDATES.find(p => existsSync(p));
if (!browser) {
  console.error("Couldn't find Chrome or Edge. Set BROWSER to its path and try again.");
  process.exit(1);
}

async function up(base) {
  try {
    return (await fetch(`${base}/resume/print`)).ok;
  } catch {
    return false;
  }
}

// The dev server: the running one, or a temporary one.
let base = "http://localhost:4321";
let server = null;
if (!(await up(base))) {
  base = "http://localhost:4399";
  console.log("Starting a dev server for a moment...");
  // Astro itself (not through npx), so stop() ends the server and nothing
  // is left running on 4399 afterwards.
  const astro = join(ROOT, "node_modules", "astro", "bin", "astro.mjs");
  server = spawn(process.execPath, [astro, "dev", "--port", "4399"], { cwd: ROOT, stdio: "ignore" });
  for (let i = 0; i < 90 && !(await up(base)); i++) await sleep(1000);
  if (!(await up(base))) {
    console.error("The dev server didn't start.");
    stop();
    process.exit(1);
  }
}

function stop() {
  if (!server) return;
  if (process.platform === "win32") execFile("taskkill", ["/pid", String(server.pid), "/T", "/F"], () => {});
  else server.kill();
}

function print(url, out) {
  // Start clean, so an old file can't pass for a new one.
  try {
    unlinkSync(out);
  } catch {}
  const profile = mkdtempSync(join(tmpdir(), "resume-pdf-"));
  return new Promise((ok, fail) => {
    execFile(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=6000", // let the fonts and photo load
        `--print-to-pdf=${out}`,
        url,
      ],
      { timeout: 90000 },
      err => {
        try {
          rmSync(profile, { recursive: true, force: true });
        } catch {}
        if (err || !existsSync(out)) fail(err ?? new Error("no PDF written"));
        else ok(out);
      }
    );
  });
}

const jobs = [[`${base}/resume/print`, join(ROOT, "public", "resume.pdf")]];
if (existsSync(join(ROOT, "private", "contact.json")))
  jobs.push([`${base}/resume/print-private`, join(ROOT, "private", "Gokul_Naga_Sai_Resume.pdf")]);

try {
  for (const [url, out] of jobs) {
    await print(url, out);
    console.log(`  ✓ ${out.replace(ROOT, ".")}  (${Math.round(statSync(out).size / 1024)} KB)`);
  }
} catch (e) {
  console.error("Printing failed:", e.message);
  process.exitCode = 1;
} finally {
  stop();
}
