#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const preEdit = args.includes("--pre-edit");
const rootArg = args.find((arg) => !arg.startsWith("--"));
const root = path.resolve(rootArg || process.cwd());
const src = path.join(root, "src");
const viewsDir = path.join(src, "views");
const componentsPagesDir = path.join(src, "components", "pages");

const exists = (filePath) => fs.existsSync(filePath);
const read = (filePath) => fs.readFileSync(filePath, "utf8");

function walk(dir, files = []) {
  if (!exists(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath, files);
    else files.push(fullPath);
  }
  return files;
}

function normalizeFeatureName(name) {
  return name
    .replace(/\.(vue|tsx|jsx|ts|js|svelte)$/i, "")
    .replace(/View$/i, "")
    .replace(/Page$/i, "")
    .replace(/List$/i, "")
    .replace(/Management$/i, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toCamelKebab(name) {
  return name.replace(/-/g, "");
}

const viewFiles = walk(viewsDir).filter((file) =>
  /\.(vue|tsx|jsx|svelte)$/i.test(file)
);
const pageComponentFiles = walk(componentsPagesDir).filter((file) =>
  /\.(vue|tsx|jsx|svelte)$/i.test(file)
);

const failures = [];
const warnings = [];

if (!viewFiles.length) {
  warnings.push("No route/view files were found under src/views.");
}

const duplicatedChromeViews = [];
const allInOneCrudViews = [];

for (const file of viewFiles) {
  const text = read(file);
  const rel = path.relative(root, file);
  const lower = text.toLowerCase();
  const hasTable = /<table\b|data-table|n-data-table|el-table|columns\s*=|columns\s*:/.test(text);
  const hasCreateEdit =
    /edit|editing|create|新增|编辑|modal|drawer|dialog|form/i.test(text) &&
    /delete|删除|remove/i.test(text);
  const hasInlineForm =
    /<form\b|<n-form\b|<el-form\b|<a-form\b|<Form\b|textarea|input|select|v-model|useState\(|reactive\(|ref\(/i.test(
      text
    );
  const importsPageComponent = /components\/pages|@\/components\/pages|\.\.\/components\/pages/i.test(
    text
  );

  if (hasTable && hasCreateEdit && hasInlineForm && !importsPageComponent) {
    allInOneCrudViews.push(rel);
  }

  const hasAppChromeMarkup =
    /class(Name)?=["'][^"']*(app-shell|admin-layout|layout-shell|main-layout|sidebar|side-nav|sidenav|app-sidebar|admin-sidebar|topbar|top-bar|header|app-header|admin-header|footer|app-footer|admin-footer|breadcrumb|global-toolbar|global-actions|account-menu|user-menu|notification|navigation|nav-list|menu)[^"']*["']/i.test(
      text
    ) ||
    /<(aside|nav|header|footer)\b/i.test(text) ||
    /\b(menuItems|menu-items|sidebarItems|navItems|navigationItems|breadcrumbItems|userMenuItems|accountMenuItems|globalActions|notificationItems)\b/i.test(
      text
    ) ||
    /\b(function|const)\s+(AppShell|AdminLayout|MainLayout|Sidebar|SideNav|Topbar|Header|Footer|Breadcrumbs?|UserMenu|AccountMenu|Notifications?|GlobalToolbar|GlobalActions)\b/i.test(
      text
    );
  const hasManyRouteLinks = (text.match(/router-link|<Link\b|href=["']\/|to=["']\//gi) || []).length >= 3;
  const hasGlobalChromeTags = /<(aside|nav|header|footer)\b/i.test(text);
  const hasRepeatedChromeSignals =
    /sidebar|side-nav|sidenav|topbar|top-bar|breadcrumb|account-menu|user-menu|notification|global-toolbar|global-actions|app-shell|admin-layout|main-layout|menuItems|navItems|navigationItems/i.test(
      text
    );

  if (hasAppChromeMarkup && (hasManyRouteLinks || hasGlobalChromeTags || hasRepeatedChromeSignals)) {
    duplicatedChromeViews.push(rel);
  }
}

if (allInOneCrudViews.length) {
  failures.push(
    [
      "All-in-one admin CRUD route/view files detected.",
      "CRUD route/view files must orchestrate table/filter/modal state only; create/edit forms belong in page-owned components under src/components/pages/<feature>/ or the project equivalent.",
      ...allInOneCrudViews.map((file) => `- ${file}`),
    ].join("\n")
  );
}

if (duplicatedChromeViews.length > 1) {
  failures.push(
    [
      "Duplicated app-shell/common UI markup appears in multiple route/view files.",
      "Admin layout chrome and shared UI such as sidebar, header/topbar, footer, breadcrumbs, global actions, account menu, notifications, and navigation must be centralized in shared components, route meta, menu config, or an existing shell component.",
      ...duplicatedChromeViews.map((file) => `- ${file}`),
    ].join("\n")
  );
}

for (const file of viewFiles) {
  const text = read(file);
  const rel = path.relative(root, file);
  const feature = normalizeFeatureName(path.basename(file));
  if (!feature) continue;

  const lower = text.toLowerCase();
  const looksCrud =
    /crud|增删改查|新增|编辑|删除|create|edit|delete|modal|drawer|dialog/i.test(text) &&
    /table|列表|filter|search|搜索|columns/i.test(text);
  if (!looksCrud) continue;

  const compactFeature = toCamelKebab(feature);
  const matchingPageComponents = pageComponentFiles.filter((componentFile) => {
    const componentRel = path.relative(root, componentFile).toLowerCase();
    const compactRel = componentRel.replace(/[^a-z0-9]/g, "");
    return (
      componentRel.includes(`/components/pages/${feature}/`) ||
      compactRel.includes(`componentspages${compactFeature}`) ||
      compactRel.includes(`${compactFeature}modal`) ||
      compactRel.includes(`${compactFeature}drawer`) ||
      compactRel.includes(`${compactFeature}form`)
    );
  });

  if (!matchingPageComponents.length && /modal|drawer|dialog|form|新增|编辑|create|edit/i.test(text)) {
    failures.push(
      [
        `No page-owned create/edit component found for CRUD view ${rel}.`,
        `Expected a component near src/components/pages/${feature}/, such as ${feature} modal/drawer/form, or the existing project equivalent.`,
      ].join("\n")
    );
  }
}

if (warnings.length) {
  console.log(["Admin engineering warnings:", ...warnings.map((item) => `- ${item}`)].join("\n"));
}

if (failures.length) {
  const prefix = preEdit
    ? [
        "Pre-edit admin engineering audit failed.",
        "Do not create or modify admin CRUD/page files until these structural issues are normalized or the user explicitly approves a temporary below-standard patch.",
      ].join("\n")
    : "Admin engineering check failed:";
  console.error([prefix, ...failures].join("\n\n"));
  process.exit(1);
}

console.log(preEdit ? "Pre-edit admin engineering audit passed." : "Admin engineering check passed.");
