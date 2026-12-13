import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

check(/<!doctype html>/i.test(html), "Missing HTML5 doctype.");
check(/<html[^>]*lang="ar"[^>]*dir="rtl"/i.test(html), "Arabic RTL must be the default document language and direction.");
check(/<meta[^>]*name="viewport"[^>]*content="width=device-width, initial-scale=1"/i.test(html), "Missing responsive viewport metadata.");
check(/<title>[^<]+<\/title>/i.test(html), "Missing page title.");
check(/<meta[^>]*name="description"/i.test(html), "Missing search description.");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const seen = new Set();
for (const id of ids) {
  check(!seen.has(id), `Duplicate HTML id: ${id}`);
  seen.add(id);
}
for (const id of ["home", "services", "about", "work", "process", "contact", "lang", "menu", "year"]) {
  check(seen.has(id), `Required section or control is missing: #${id}`);
}
for (const match of html.matchAll(/href="#([^"]+)"/g)) {
  check(seen.has(match[1]), `Broken in-page link: #${match[1]}`);
}
for (const match of html.matchAll(/<a\b([^>]*)>/gi)) {
  const attrs = match[1];
  if (/\btarget="_blank"/i.test(attrs)) {
    check(/\brel="[^"]*\bnoopener\b/i.test(attrs), "External new-tab link must include rel=noopener.");
  }
}
check(/id="menu"[^>]*aria-expanded="false"/i.test(html), "Mobile menu must expose its initial expanded state.");
check(/navigation\.querySelectorAll\('a'\)\.forEach\(link=>link\.addEventListener\('click',closeNavigation\)\)/.test(html), "Mobile menu must close after a navigation link is selected.");
check(!/lorem ipsum|TODO:|REPLACE_ME/i.test(html), "Placeholder content detected.");

if (failures.length) {
  console.error("Website quality checks failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Website quality checks passed: ${ids.length} unique IDs, required sections, in-page links, metadata and navigation accessibility.`);
}
