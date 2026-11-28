import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGE = path.join(ROOT, "dist", "index.html");
const SERVER_BUILD = path.join(ROOT, "dist-server");
const SERVER_ENTRY = path.join(SERVER_BUILD, "entry-server.js");
const PLACEHOLDER = "<!--app-html-->";

const { render } = await import(pathToFileURL(SERVER_ENTRY).href);
const page = await readFile(PAGE, "utf8");

if (!page.includes(PLACEHOLDER)) {
  throw new Error(`${PLACEHOLDER} is missing from ${PAGE}`);
}

await writeFile(
  PAGE,
  page.replace(PLACEHOLDER, () => render()),
);
await rm(SERVER_BUILD, { recursive: true, force: true });

console.log(`prerendered ${path.relative(ROOT, PAGE)}`);
