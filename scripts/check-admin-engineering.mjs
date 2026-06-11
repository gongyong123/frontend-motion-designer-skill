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
const srcFiles = walk(src).filter((file) => /\.(vue|tsx|jsx|svelte|ts|js)$/i.test(file));
const styleFiles = walk(src).filter((file) => /\.(css|scss|sass|less|styl)$/i.test(file));
const styleText = styleFiles.map((file) => read(file)).join("\n");
const filterRowAutoGridCanCollapseSelects = /\.filter-row\b[\s\S]{0,500}grid-template-columns\s*:\s*[^;]*repeat\s*\([^;)]*\bauto\b/i.test(styleText);
const filterRowSelectHasStableSizing = /\.filter-row\b[\s\S]{0,900}\.n-select\b[\s\S]{0,260}(?:flex\s*:\s*[^;]*(?:\d+px|rem|em)|width\s*:|min-width\s*:|flex-basis\s*:)/i.test(styleText);

const failures = [];
const warnings = [];

if (!viewFiles.length) {
  warnings.push("No route/view files were found under src/views.");
}

const duplicatedChromeViews = [];
const allInOneCrudViews = [];
const crudLayoutFailures = [];
const detailLayoutFailures = [];
const overviewLayoutFailures = [];
const shellLayoutFailures = [];

function looksLikeCrudViewText(text) {
  return (
    /crud|增删改查|新增|编辑|删除|create|edit|delete|modal|drawer|dialog/i.test(text) &&
    /table|列表|filter|search|搜索|columns|n-data-table|data-table/i.test(text)
  );
}

function isDetailView(file) {
  return /detail/i.test(path.basename(file));
}

function parseStringArrayLiteral(text, name) {
  const match = text.match(new RegExp(`const\\s+${name}\\s*=\\s*ref\\s*\\(\\s*\\[([\\s\\S]*?)\\]\\s*\\)`));
  if (!match) return null;
  return [...match[1].matchAll(/['"`]([^'"`]+)['"`]/g)].map((item) => item[1]);
}

function parseColumnChoiceKeys(text) {
  const match = text.match(/const\s+columnChoices\s*=\s*\[([\s\S]*?)\]\s*(?:\n\s*const|\n\s*function|\n\s*async|\n\s*onMounted|$)/);
  if (!match) return [];
  return [...match[1].matchAll(/key\s*:\s*['"`]([^'"`]+)['"`]/g)].map((item) => item[1]);
}

function countColumnKeyDefinitions(text) {
  return (text.match(/\bkey\s*:\s*['"`][^'"`]+['"`]/g) || []).length;
}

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

  if (/overview|dashboard/i.test(path.basename(file))) {
    const hasStatusMetricContent =
      /\b(Operational|Ready|Readiness|Routes|Build|Application|Health|Status|Progress)\b/i.test(text);
    const hasCards =
      /metric-card|stat-card|status-card|overview-card|readiness-card|<n-card|<NCard|class=["'][^"']*card/i.test(text);
    const hasStableLayoutSignal =
      /grid-template-columns|minmax\(|flex-wrap|align-items|gap\s*:|class=["'][^"']*(overview-grid|metric-grid|status-grid|readiness-panel|metric-card|stat-card)[^"']*/i.test(
        text + "\n" + styleText
      );
    const hasRiskyInlineMetricSignal =
      /\b(font-size\s*:\s*(?:3[2-9]|[4-9]\d)px|text-[4-9]xl|display\s*:\s*inline|white-space\s*:\s*nowrap|position\s*:\s*absolute|margin-left\s*:\s*-\d)/i.test(
        text + "\n" + styleText
      );

    if (hasStatusMetricContent && hasCards && !hasStableLayoutSignal) {
      overviewLayoutFailures.push(
        `${rel}: Overview status/metric cards lack stable grid/flex/gap/wrapping layout signals, which can cause label/value/badge overlap.`
      );
    }

    if (hasStatusMetricContent && hasRiskyInlineMetricSignal && !/overflow-wrap|word-break|flex-wrap|grid-template-columns|minmax\(/i.test(text + "\n" + styleText)) {
      overviewLayoutFailures.push(
        `${rel}: Overview uses overlap-prone metric styling without wrapping/containment safeguards.`
      );
    }
  }

  const looksCrud = looksLikeCrudViewText(text);
  const standardListView = looksCrud && hasTable && !isDetailView(file);

  if (standardListView) {
    const hasRecognizablePageHeader =
      /page-heading|page-header|PageHeader|CrudPageHeader|ListPageHeader|<h1\b|<h2\b/i.test(text);
    if (!hasRecognizablePageHeader) {
      crudLayoutFailures.push(`${rel}: standard CRUD/list page is missing a recognizable PageHeader/title region.`);
    }

    if (/toolbar-subtitle|page-subtitle|Manage\s+.+\./i.test(text)) {
      crudLayoutFailures.push(`${rel}: standard CRUD/list page renders a page subtitle/description.`);
    }

    const hasColumnSettingsTrigger =
      />\s*Columns\s*</i.test(text) ||
      /['"`]Columns['"`]/.test(text) ||
      /column-settings|ColumnSettings|TableColumnSettings|ColumnVisibility|useColumnSettings/i.test(text);
    if (!hasColumnSettingsTrigger) {
      crudLayoutFailures.push(`${rel}: standard CRUD/list page is missing a real Columns table-tool control.`);
    }

    if (
      /<n-button\b[\s\S]{0,220}>\s*Columns\s*<\/n-button>/i.test(text) &&
      !/<n-button\b(?=[^>]*\btype\s*=\s*["']primary["'])(?=[^>]*\bghost\b)[^>]*>[\s\S]{0,80}\bColumns\b[\s\S]{0,80}<\/n-button>/i.test(text)
    ) {
      crudLayoutFailures.push(`${rel}: Naive UI Columns trigger must be n-button type="primary" ghost.`);
    }

    const visibleColumns = parseStringArrayLiteral(text, "visibleColumns");
    const columnChoiceKeys = parseColumnChoiceKeys(text).filter((key) => key !== "actions" && key !== "selection");
    if (visibleColumns && columnChoiceKeys.length) {
      const missingDefaultColumns = columnChoiceKeys.filter((key) => !visibleColumns.includes(key));
      if (missingDefaultColumns.length) {
        crudLayoutFailures.push(
          `${rel}: fresh column settings hide table data columns by default (${missingDefaultColumns.join(", ")}).`
        );
      }
    }

    const filterControlMatches = text.match(/v-model(?::value)?=["'][^"']*filters\./gi) || [];
    if (filterControlMatches.length > 0 && !/>\s*Reset\s*</i.test(text)) {
      crudLayoutFailures.push(`${rel}: filters exist but the toolbar is missing Reset.`);
    }

    const hasAdvancedTrigger = /Advanced|More filters|More Filters|advanced filters|showAdvanced|advancedShow|advancedModal/i.test(text);
    if (filterControlMatches.length > 3 && !hasAdvancedTrigger) {
      crudLayoutFailures.push(`${rel}: too many filters are rendered inline without an Advanced/More filters trigger.`);
    }

    if (
      /class=["'][^"']*\badvanced-grid\b[^"']*["']/i.test(text) &&
      !/<(?:n-modal|el-dialog|a-modal|Modal|Dialog)\b/i.test(text)
    ) {
      crudLayoutFailures.push(`${rel}: advanced filters are rendered inline instead of inside a bounded modal/dialog.`);
    }

    if (
      /class=["'][^"']*\bfilter-row\b[^"']*["'][\s\S]{0,1600}<n-select\b/i.test(text) &&
      filterRowAutoGridCanCollapseSelects &&
      !filterRowSelectHasStableSizing
    ) {
      crudLayoutFailures.push(
        `${rel}: filter row uses auto-sized grid columns with selects, which can collapse controls and leave suffix icons/separators next to Search.`
      );
    }

    if (/<n-data-table\b/i.test(text) && countColumnKeyDefinitions(text) >= 16 && !/(?:scroll-x|scrollX|x-scroll|horizontalScroll)/i.test(text)) {
      crudLayoutFailures.push(
        `${rel}: dense data table does not configure table-local horizontal scrolling, so columns can shrink into wrapped or clipped headers.`
      );
    }

    if (/<n-data-table\b/i.test(text) && !/(?:\bpagination\b|:pagination\b|v-model:page|@update:page)/i.test(text)) {
      crudLayoutFailures.push(`${rel}: data table is missing pagination wiring.`);
    }

    if (/\btitle\s*:\s*['"`]Actions['"`]/i.test(text) && !/\bfixed\s*:\s*['"`]right['"`]/i.test(text)) {
      crudLayoutFailures.push(`${rel}: Actions column is not fixed/sticky on the right.`);
    }

    if (/<n-card[\s\S]{0,1600}<n-data-table/i.test(text) && !/<n-data-table[\s\S]{0,600}(?:bordered\s*=\s*["']?false|:bordered\s*=\s*["']?false)/i.test(text)) {
      crudLayoutFailures.push(`${rel}: table is wrapped in a card without disabling the inner data-table outer border.`);
    }
  }

  if (isDetailView(file)) {
    if (/toolbar-subtitle|page-subtitle/i.test(text)) {
      detailLayoutFailures.push(`${rel}: detail page uses subtitle text instead of a proper object header metadata row.`);
    }

    const mentionsBothMetadata = /Created Time|createdAt|created_at|createdTime|created_time/.test(text) &&
      /Updated Time|updatedAt|updated_at|updatedTime|updated_time/.test(text);
    const hasIconDrivenMetadata = /Calendar|CalendarPlus|Clock|History|TimeOutline|NIcon|icon/i.test(text);
    if (mentionsBothMetadata && !hasIconDrivenMetadata) {
      detailLayoutFailures.push(`${rel}: created/updated metadata is not rendered as icon-driven header metadata.`);
    }

    const metadataBlocks = [
      ...text.matchAll(/(?:class(?:Name)?=["'][^"']*(?:detail-meta|object-meta|header-meta|metadata)[^"']*["'][\s\S]{0,900})/gi),
    ].map((match) => match[0]);
    const metadataBlockText = metadataBlocks.join("\n");
    if (
      /<n-icon[\s\S]{0,120}>\s*Created\b|<n-icon[\s\S]{0,120}>\s*Updated\b|>\s*Created\s*\{\{|>\s*Updated\s*\{\{/i.test(text) ||
      /\b(detail-meta|object-meta|header-meta|metadata)\b[\s\S]{0,900}\b(Created|Created Time|Updated|Updated Time)\b/i.test(metadataBlockText)
    ) {
      detailLayoutFailures.push(`${rel}: detail header metadata uses literal Created/Updated text instead of icon + value only.`);
    }

    const detailKeyValueStyleText = text + "\n" + styleText;
    if (
      /(?:detail|key-value|keyValue|kv-|kv_)[\s\S]{0,900}(?:n-tag|tag|badge)[\s\S]{0,260}(?:width\s*:\s*100%|display\s*:\s*block|flex\s*:\s*1|align-self\s*:\s*stretch)/i.test(detailKeyValueStyleText) ||
      /(?:n-tag|tag|badge)[\s\S]{0,260}(?:width\s*:\s*100%|display\s*:\s*block|flex\s*:\s*1|align-self\s*:\s*stretch)[\s\S]{0,900}(?:detail|key-value|keyValue|kv-|kv_)/i.test(detailKeyValueStyleText)
    ) {
      detailLayoutFailures.push(`${rel}: detail key-value tags/badges must be compact content-sized, not full-width or flex-filled.`);
    }

    if (
      /(?:detail|key-value|keyValue|kv-|kv_)[\s\S]{0,900}(?:n-button|button|link)[\s\S]{0,320}(?:justify-content\s*:\s*center|text-align\s*:\s*center|width\s*:\s*100%)/i.test(detailKeyValueStyleText)
    ) {
      detailLayoutFailures.push(`${rel}: detail key-value clickable link/button values must be left/start aligned and content-sized.`);
    }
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

const shellCandidateFiles = srcFiles.filter((file) => {
  const rel = path.relative(root, file);
  const name = path.basename(file);
  const text = read(file);
  return (
    /src\/(?:layouts?|layout|components\/layouts?|components\/layout)\//i.test(rel) ||
    /(AppShell|AdminLayout|MainLayout|DashboardLayout|BaseLayout|Sidebar|SideNav|Topbar|Header)\.(vue|tsx|jsx|svelte)$/i.test(name) ||
    /\b(AppShell|AdminLayout|MainLayout|DashboardLayout|Sidebar|SideNav|Topbar)\b/i.test(text) ||
    /class(Name)?=["'][^"']*(app-shell|admin-layout|layout-shell|main-layout|sidebar|side-nav|sidenav|topbar|top-bar|content-scroll|main-content)[^"']*["']/i.test(text)
  );
});

if (shellCandidateFiles.length) {
  const shellText = `${shellCandidateFiles.map((file) => read(file)).join("\n")}\n${styleText}`;
  const shellRelList = shellCandidateFiles.map((file) => path.relative(root, file));
  const directViewportHeightSignal =
    /\b(?:height|min-height|minHeight)\s*[:=]\s*["'`]?(?:100(?:dvh|svh|vh)|calc\s*\(\s*100(?:dvh|svh|vh))/i.test(shellText) ||
    /\b(?:h-screen|min-h-screen|h-dvh|min-h-dvh|min-h-\[100dvh\]|h-\[100dvh\])\b/i.test(shellText);
  const rootPercentHeightSignal =
    /(?:html|body|#app|#root)[\s\S]{0,260}\bheight\s*:\s*100%/i.test(shellText) &&
    /\b(?:height|min-height|minHeight)\s*[:=]\s*["'`]?100%/i.test(shellText);
  const viewportHeightSignal = directViewportHeightSignal || rootPercentHeightSignal;
  const overflowContainmentSignal =
    /\boverflow\s*:\s*hidden\b/i.test(shellText) || /\boverflow-hidden\b/i.test(shellText);
  const independentScrollSignal =
    /\boverflow(?:-y)?\s*:\s*auto\b/i.test(shellText) ||
    /\b(?:overflow-auto|overflow-y-auto|scroll-container|content-scroll|main-scroll|nav-scroll)\b/i.test(shellText);

  if (!viewportHeightSignal) {
    shellLayoutFailures.push(
      `Shared admin shell/layout lacks an explicit viewport-height contract. Add height/min-height 100vh/100dvh, h-screen, or root 100% height propagation so Sidebar reaches the viewport bottom. Candidates: ${shellRelList.join(", ")}.`
    );
  }

  if (!overflowContainmentSignal) {
    shellLayoutFailures.push(
      `Shared admin shell/layout lacks overflow containment. Add overflow: hidden (or framework equivalent) to the app shell/root so normal page scrolling does not move the Sidebar/Topbar. Candidates: ${shellRelList.join(", ")}.`
    );
  }

  if (!independentScrollSignal) {
    shellLayoutFailures.push(
      `Shared admin shell/layout lacks independent scroll-region signals. Main content and Sidebar navigation should own scoped overflow such as overflow: auto / overflow-y: auto. Candidates: ${shellRelList.join(", ")}.`
    );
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
  const looksCrud = looksLikeCrudViewText(text);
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

if (crudLayoutFailures.length) {
  failures.push(
    [
      "Blocking admin CRUD layout contract violations detected.",
      "Every admin CRUD/list/management page must follow the fixed CRUD layout contract before completion: shared shell, page header actions, stable filter toolbar, modal advanced filters, applied-filter tags, real Columns tooling, readable table widths, right-side row actions, and bottom-right pagination.",
      ...crudLayoutFailures.map((item) => `- ${item}`),
    ].join("\n")
  );
}

if (detailLayoutFailures.length) {
  failures.push(
    [
      "Admin detail layout contract violations detected.",
      "Detail pages must render an object header with resource label, display name, icon-driven created/updated metadata, and configured actions.",
      ...detailLayoutFailures.map((item) => `- ${item}`),
    ].join("\n")
  );
}

if (overviewLayoutFailures.length) {
  failures.push(
    [
      "Admin Overview visual stability violations detected.",
      "Empty admin Overview pages may use neutral placeholder content, but status/metric/progress cards must not overlap, clip, or squeeze text. Use stable grid/flex layouts with gaps, wrapping, min-width: 0, and responsive constraints before completion.",
      ...overviewLayoutFailures.map((item) => `- ${item}`),
    ].join("\n")
  );
}

if (shellLayoutFailures.length) {
  failures.push(
    [
      "Admin shell viewport-height/scroll contract violations detected.",
      "Admin framework layout must fill the browser viewport: the shared shell/root should own viewport height and overflow containment, while Main content and Sidebar navigation use independent scroll regions. A Sidebar/account block ending above the viewport bottom is incomplete.",
      ...shellLayoutFailures.map((item) => `- ${item}`),
    ].join("\n")
  );
}

const visibleBackendHostFiles = [];
const invalidColumnTriggerFiles = [];
const fakeScaffoldFiles = [];
for (const file of srcFiles) {
  const text = read(file);
  const rel = path.relative(root, file);
  if (/10\.\d{1,3}\.\d{1,3}\.\d{1,3}:\d{2,5}|localhost:\d{2,5}|127\.0\.0\.1:\d{2,5}/.test(text)) {
    const isApiConfig = /api|http|axios|request|config|env|vite/i.test(rel);
    if (!isApiConfig) visibleBackendHostFiles.push(rel);
  }

  if (/<n-button\b[^>]*\bsecondary\b[^>]*>[\s\S]*?\bColumns\b[\s\S]*?<\/n-button>/i.test(text)) {
    invalidColumnTriggerFiles.push(rel);
  }

  const obviousFakeRecords =
    /example\.com|Avery Stone|Mina Chen|Noah Reed|Date\.now\(\)|US East|US West|Asia Pacific|Invoice export|User import|Permission review/.test(
      text
    );
  const isAllowedAuthView = /views\/(Login|SignIn|Auth)View\.vue$/i.test(rel);
  const genericFakeModule =
    /views\/(Users|Settings)View\.vue$/.test(rel) &&
    !/api\/|axios|fetch\(|http\.|request\(/i.test(text);
  if (!isAllowedAuthView && (obviousFakeRecords || genericFakeModule)) {
    fakeScaffoldFiles.push(rel);
  }
}

if (visibleBackendHostFiles.length) {
  failures.push(
    [
      "Backend service host appears in visible/source UI files.",
      "Backend service inputs belong in env/API config, not visible product UI, unless the spec explicitly defines a server status feature.",
      ...visibleBackendHostFiles.map((file) => `- ${file}`),
    ].join("\n")
  );
}

if (invalidColumnTriggerFiles.length) {
  failures.push(
    [
      "Column settings trigger uses a secondary/default button.",
      "The visible Columns trigger must use the selected UI library's primary ghost/outline style; for Naive UI use n-button type=\"primary\" ghost.",
      ...invalidColumnTriggerFiles.map((file) => `- ${file}`),
    ].join("\n")
  );
}

if (fakeScaffoldFiles.length) {
  failures.push(
    [
      "Obvious fake admin scaffold pages/data detected.",
      "When initializing an admin console without supplied business modules/specs, generate only login/auth plus Overview. Do not invent Users, Settings, fake emails, fake people, fake regions, or fake CRUD data.",
      ...fakeScaffoldFiles.map((file) => `- ${file}`),
    ].join("\n")
  );
}

const packageJsonPath = path.join(root, "package.json");
const appVuePath = path.join(src, "App.vue");
if (exists(packageJsonPath) && exists(appVuePath)) {
  const packageText = read(packageJsonPath);
  const appText = read(appVuePath);
  if (/["']?naive-ui["']?/.test(packageText) && /<n-config-provider\b/i.test(appText) && !/theme-overrides|themeOverrides/i.test(appText)) {
    failures.push(
      [
        "Naive UI is used without central primary theme overrides.",
        "Empty/new admin scaffolds must configure the UI library primary token, usually default admin blue #2F63F6, so Naive UI green does not become the product theme.",
        "- src/App.vue",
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
