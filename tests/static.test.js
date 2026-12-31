const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { concepts } = require("../data.js");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("every data concept has an accessible diagram button", () => {
  const ids = [...html.matchAll(/data-concept="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids.sort(), concepts.map((concept) => concept.id).sort());
  for (const id of ids) {
    const node = html.match(new RegExp(`<g class="concept-node" data-concept="${id}"[\\s\\S]*?<\\/g>`))[0];
    assert.match(node, /role="button"/);
    assert.match(node, /tabindex="0"/);
    assert.match(node, /aria-label="[^"]+"/);
  }
});

test("all five original concept groups and their vertical labels are present", () => {
  const labels = [
    "databases in general",
    "simple collections",
    "ineligible for copyright",
    "standalone works",
    "protected by a related right"
  ];
  assert.equal((html.match(/class="group-bracket/g) || []).length, 5);
  for (const label of labels) {
    const pattern = new RegExp(`<text class="group-label[^"]*" transform="translate\\([^\"]+\\) rotate\\(-90\\)">${label}</text>`);
    assert.match(html, pattern, label);
  }
});

test("all local HTML assets exist and there are no remote frontend dependencies", () => {
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (/^(?:https?:|#|mailto:)/.test(reference)) continue;
    if (reference === "./") continue;
    assert.ok(fs.existsSync(path.join(root, reference)), `Missing local asset: ${reference}`);
  }
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(scripts, ["data.js", "app.js"]);
  assert.ok(scripts.every((source) => !source.startsWith("http")));
});

test("the page includes keyboard, reduced-motion, and no-script support", () => {
  assert.match(html, /class="skip-link"/);
  assert.match(html, /<noscript>/);
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /:focus-visible/);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /event\.key === "Enter"/);
  assert.match(app, /event\.key === "Escape"/);
});
