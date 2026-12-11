import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../..");

test("Plan footer uses filled warning button", () => {
  const planJs = fs.readFileSync(path.join(repoRoot, "public/js/views/plan.js"), "utf8");
  assert.match(
    planJs,
    /id="btn-plan"[^>]*color="warning"[^>]*variant="filled"/
  );
});

test("last refresh caption lives in Settings panel, not header", () => {
  const html = fs.readFileSync(path.join(repoRoot, "public/index.html"), "utf8");
  assert.doesNotMatch(html, /header-last-refresh/);
  assert.match(html, /id="settings-last-refresh"/);
  assert.doesNotMatch(html, /Key: runtime by default/);

  const appJs = fs.readFileSync(path.join(repoRoot, "public/js/app.js"), "utf8");
  assert.match(appJs, /getElementById\("settings-last-refresh"\)/);
  assert.doesNotMatch(appJs, /header-last-refresh/);
});

test("Plan button warning tokens scoped in app.css", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /\.plan-side modus-wc-button#btn-plan/);
  assert.match(css, /--modus-wc-color-warning:/);
  assert.match(css, /--wa:/);
});