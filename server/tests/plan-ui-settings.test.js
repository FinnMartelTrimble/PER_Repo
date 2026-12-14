import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../..");

test("Plan footer uses Clear-style tertiary borderless accent buttons", () => {
  const planJs = fs.readFileSync(path.join(repoRoot, "public/js/views/plan.js"), "utf8");
  assert.match(
    planJs,
    /id="btn-plan"[^>]*class="per-btn-plan"[^>]*color="tertiary"[^>]*variant="borderless"/
  );
  assert.match(
    planJs,
    /id="btn-dispatch"[^>]*class="per-btn-dispatch"[^>]*color="tertiary"[^>]*variant="borderless"/
  );
  assert.doesNotMatch(planJs, /id="btn-plan"[^>]*variant="filled"/);
  assert.doesNotMatch(planJs, /id="btn-dispatch"[^>]*variant="filled"/);
});

test("header brand lockup is horizontal without Plan Execute Review tagline", () => {
  const html = fs.readFileSync(path.join(repoRoot, "public/index.html"), "utf8");
  assert.match(html, /class="rc-brand-lockup"/);
  assert.match(html, /aria-label="Trimble Route Command Home"/);
  assert.match(html, /route-command-icon\.webp/);
  assert.match(html, /class="rc-product-name">Route Command</);
  assert.doesNotMatch(html, /rc-product-name-line/);
  assert.doesNotMatch(html, /brand-tagline/);
  assert.doesNotMatch(html, /Plan · Execute · Review/);

  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /\.rc-brand-lockup\s*\{[^}]*gap:\s*12px/s);
  assert.match(css, /\.rc-product-brand\s*\{[^}]*gap:\s*8px/s);
  assert.match(css, /\.rc-brand-divider\s*\{[^}]*#2e2e34/s);
  assert.match(css, /\.rc-product-name\s*\{[^}]*white-space:\s*nowrap/s);
  assert.match(css, /\.rc-product-name\s*\{[^}]*font-size:\s*1\.25rem/s);
  assert.match(
    css,
    /\.rc-parent-logo\s*\{[^}]*--modus-wc-color-primary:\s*light-dark\([\s\S]*#f4f4f5/s
  );
  const panelToken = css.match(/--per-panel:\s*light-dark\([^;]+;/s)?.[0] ?? "";
  assert.match(panelToken, /var\(--per-panel-surface\)/);
  assert.match(
    css,
    /--per-bg:\s*light-dark\([\s\S]*var\(--per-panel-surface\)\s*\)/s
  );
  assert.match(
    css,
    /\.app-header\s*\{[^}]*background:\s*light-dark\(var\(--per-glass\),\s*var\(--per-panel\)\)/s
  );
  const chromeToken = css.match(/--per-chrome:\s*light-dark\([^;]+;/s)?.[0] ?? "";
  assert.match(chromeToken, /var\(--per-panel-surface\)/);
  assert.doesNotMatch(chromeToken, /var\(--per-canvas\)/);
  assert.match(css, /\.plan-map-wrap\s*\{[^}]*grid-column:\s*2/s);
  assert.match(css, /\.plan-map-wrap\s*\{[^}]*background:\s*var\(--per-canvas\)/s);
  assert.match(css, /\.execute-map-wrap\s*\{[^}]*background:\s*var\(--per-canvas\)/s);
  assert.match(css, /\.review-map-wrap\s*\{[^}]*background:\s*var\(--per-canvas\)/s);
  assert.match(
    css,
    /@media \(prefers-color-scheme: dark\)[\s\S]*\.app-header\s*\{[^}]*background:\s*var\(--per-panel-surface\)/s
  );
  assert.match(css, /@media \(max-width: 767px\)[\s\S]*\.rc-parent-logo[\s\S]*display:\s*none/);

  assert.ok(
    fs.existsSync(path.join(repoRoot, "public/img/route-command-icon.webp")),
    "route-command-icon.webp should exist in public/img"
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

test("Plan drawer heading is Planned Routes", () => {
  const planJs = fs.readFileSync(path.join(repoRoot, "public/js/views/plan.js"), "utf8");
  assert.match(planJs, /<h2>Planned Routes<\/h2>/);
});

test("Plan drawer table uses subtle row selection chrome", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /--per-panel-surface:\s*#464b52/i);
  assert.match(
    css,
    /\.plan-map-wrap \.trimblemaps-canvas-container[\s\S]*height:\s*100%/s
  );
  assert.match(css, /--per-canvas:\s*#111113/i);
  assert.match(css, /\.plan-drawer \.trips-table tbody tr\s*\{[^}]*background-color:\s*var\(--per-panel\)/si);
  assert.match(css, /\.plan-drawer \.trips-table tbody tr td\s*\{[^}]*var\(--per-panel-row-line\)/si);
  assert.match(css, /\.plan-drawer \.trips-table tbody tr:hover:not\(\.is-selected\)\s*\{[^}]*var\(--per-panel-row-hover\)/si);
  assert.match(
    css,
    /\.plan-drawer \.trips-table tbody tr\.is-selected\s*\{[^}]*rgba\(0,\s*119,\s*194,\s*0\.12\)/s
  );
  assert.match(css, /\.plan-drawer \.trips-table tbody tr\.is-selected\s*\{[^}]*inset 3px 0 0 #0077c2/si);
  assert.match(
    css,
    /\.plan-drawer \.trips-table tbody tr\.is-selected td\s*\{[^}]*rgba\(0,\s*119,\s*194,\s*0\.32\)/s
  );
});

test("Unified button tokens present without Plan warning override", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /--per-primary-btn:\s*#0063a3/i);
  assert.match(css, /--per-control:\s*#242429/i);
  assert.match(css, /--per-border-unified:\s*#323238/i);
  assert.match(css, /--per-btn-clear-hover-text:/);
  assert.match(css, /--per-btn-plan-hover-bg:/);
  assert.match(css, /--per-btn-dispatch-rest-accent:/);
  assert.match(css, /--per-btn-dispatch-hover-bg:/);
  assert.match(css, /--per-btn-modify-hover-bg:/);
  assert.doesNotMatch(css, /\.plan-side modus-wc-button#btn-plan/);
});

test("Unified buttons pierce Modus shadow: secondary border + no white focus halo", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(
    css,
    /\.trips-table modus-wc-button\[color="secondary"\]\[variant="filled"\] \.modus-wc-btn \{[^}]*border: 1px solid var\(--per-border-unified\)/
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-clear \.modus-wc-btn:focus-visible,\s*\nmodus-wc-button\.per-btn-text \.modus-wc-btn:focus-visible \{[^}]*border-color: transparent/
  );
  const clearHoverBorder =
    css.match(/--per-btn-clear-hover-border:\s*[^;]+;/)?.[0] ?? "";
  assert.doesNotMatch(clearHoverBorder, /modus-wc-color-white/);
});

test("Shell main tabs use capsule segment highlight inside boxed track", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /modus-wc-tabs\.main-tabs[\s\S]*--per-shell-tab-radius:\s*999px/);
  assert.match(
    css,
    /modus-wc-tabs\.main-tabs\s+\.modus-wc-tabs\.modus-wc-tabs-boxed\s*>\s*\.modus-wc-tab[\s\S]*border-radius:\s*var\(--per-shell-tab-radius\)/s
  );
  assert.match(
    css,
    /modus-wc-tabs\.main-tabs[\s\S]*>\s*\.modus-wc-tab:is\(\.modus-wc-tab-active[\s\S]*border-radius:\s*var\(--per-shell-tab-radius\)/s
  );
});

test("Header actions use a single row (not stacked caption column)", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  const headerActionsBlock = css.match(/\.header-actions\s*\{[^}]+\}/s)?.[0] ?? "";
  assert.match(headerActionsBlock, /align-items:\s*center/);
  assert.doesNotMatch(headerActionsBlock, /flex-direction:\s*column/);
});

test("Plan asset chevron stays out of layout until hover/focus (no gray icon box)", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  const chevronBlock =
    css.match(/\.trips-table \.table-asset-chevron\s*\{[^}]+\}/s)?.[0] ?? "";
  assert.match(chevronBlock, /display:\s*none/);

  const planJs = fs.readFileSync(path.join(repoRoot, "public/js/views/plan.js"), "utf8");
  assert.match(planJs, /modus-icon-caret-down-fill table-asset-chevron/);
  assert.doesNotMatch(planJs, /modus-icon-caret-down table-asset-chevron/);
});

test("per-btn-clear hover/focus fill targets inner Modus button (full border box)", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  assert.match(css, /modus-wc-button\.per-btn-clear \.modus-wc-btn\s*\{[^}]*border:\s*1px solid var\(--per-danger\)/s);
  assert.match(
    css,
    /modus-wc-button\.per-btn-clear:not\(\[disabled\]\) \.modus-wc-btn:hover[\s\S]*--per-btn-clear-hover-bg/
  );
  assert.doesNotMatch(
    css,
    /modus-wc-button\.per-btn-clear:not\(\[disabled\]\):hover[\s\S]*background:/
  );
});

test("Plan action accent buttons mirror Clear rest border; hover/focus uses inner Modus button", () => {
  const css = fs.readFileSync(path.join(repoRoot, "public/css/app.css"), "utf8");
  const planJs = fs.readFileSync(path.join(repoRoot, "public/js/views/plan.js"), "utf8");
  assert.match(
    css,
    /modus-wc-button\.per-btn-plan \.modus-wc-btn\s*\{[^}]*border:\s*1px solid var\(--per-btn-plan-accent\)/s
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-dispatch \.modus-wc-btn\s*\{[^}]*border:\s*1px solid var\(--per-btn-dispatch-rest-accent\)/s
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-modify \.modus-wc-btn\s*\{[^}]*border:\s*1px solid var\(--per-btn-modify-accent\)/s
  );
  assert.doesNotMatch(
    css,
    /modus-wc-button\.per-btn-plan \.modus-wc-btn[\s\S]*background:\s*var\(--per-control\)/s
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-plan:not\(\[disabled\]\) \.modus-wc-btn:hover[\s\S]*--per-btn-plan-hover-bg/
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-dispatch:not\(\[disabled\]\) \.modus-wc-btn:focus-visible[\s\S]*--per-btn-dispatch-hover-bg/
  );
  assert.match(
    planJs,
    /class="per-btn-dispatch"[^>]*color="tertiary"[^>]*variant="borderless"[^>]*size="sm"/
  );
  assert.match(
    planJs,
    /class="per-btn-modify"[^>]*color="tertiary"[^>]*variant="borderless"[^>]*size="sm"/
  );
  assert.match(
    css,
    /modus-wc-button\.per-btn-modify:not\(\[disabled\]\) \.modus-wc-btn:focus-visible[\s\S]*--per-btn-modify-hover-bg/
  );
  assert.match(
    css,
    /\.trips-table modus-wc-button\.per-btn-dispatch \.modus-wc-btn[\s\S]*--per-btn-dispatch-rest-accent/s
  );
});