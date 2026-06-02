# Existing Project Inspection

Use this before adding pages, components, routes, styles, or interaction states to an existing frontend project. The goal is to improve accuracy and style consistency when the user request is broad, incomplete, or uses generic words such as "page", "list", "card", "form", "dashboard", or "button".

## Inspection Order

For existing admin projects, this inspection is a pre-edit gate before the first page, CRUD, layout, navigation, or shared-component change in the current conversation. If the project fails the admin engineering checks, do not edit files; stop and ask whether to normalize before extending the pattern.

1. Identify the app shape: monorepo, single app, nested app, docs site, package, or demo.
2. Read `package.json` to identify framework, scripts, UI library, router, state, styling system, icons, charts, tests, linting, and formatting.
3. Inspect the route/page layer: `src/router`, `src/routes`, `src/pages`, `src/views`, `app`, `pages`, `layouts`, or framework-specific equivalents.
4. Inspect app shell and layout: root layout, sidebar, topbar/header, footer placeholder, navigation config, route guards, page header patterns, breadcrumbs, tabs, and content width rules.
5. Inspect UI language conventions: i18n setup, default locale, locale files, existing UI copy language, copy key naming, and whether text is hard-coded or localized.
6. Inspect shared components: buttons, cards, forms, tables, modals, intentionally used drawers, toolbars, empty states, charts, icons, and feedback/toast primitives.
7. Inspect table preference conventions: column settings, column visibility, saved table views, density controls, localStorage helpers, or UI-library table configuration.
8. Inspect style source of truth: tokens, CSS variables, preprocessor variables, Tailwind/UnoCSS/Panda config, CSS Modules, CSS-in-JS themes, component-library theme providers, and global styles.
9. Inspect data and state conventions: stores, composables/hooks, query layer, mock data, fixtures, API clients, loading/error/empty state patterns, and local state style.
10. Inspect page-owned component conventions: `components/pages/*`, feature modules, page-scoped component folders, modal/form extraction patterns, drawer usage only when intentionally established, and what the project treats as shared versus page-specific. Avoid adding `views/*/components` unless the project already uses it.
11. Inspect naming and folder conventions: file casing, component naming, feature folders, test naming, style naming, and import aliases.
12. Find at least one similar page or component before creating a new pattern. If none exists, use the smallest standard pattern from the classified product type.

## Product-Type Signals

Use the current product type to decide what "similar" means.

- Marketing site: sections, hero structure, content blocks, CTA style, media treatment, scroll/motion style, responsive breakpoints, SEO/meta patterns, and visual asset handling.
- Admin system: app shell, sidebar/topbar, route grouping, page header, toolbar, filter bar, data table, form, modal, intentional drawer patterns, tags, pagination, batch actions, and feedback states.
- Dashboard: metric cards, chart panels, time range controls, legends, drill-down links, alert/status treatment, refresh state, and responsive chart layout.
- Digital twin: canvas/WebGL owner, scene state, selected object state, overlay panels, camera controls, layer controls, object labels, alarm states, and performance fallbacks.
- Tool/editor: canvas/work area, toolbar, inspector panel, selection state, undo/redo, save state, drag/drop patterns, keyboard shortcuts, and status feedback.
- Developer portal: docs layout, navigation depth, code blocks, API reference patterns, versioning, search, copy buttons, callouts, and content typography.

## Vague Request Defaults

When the user request is vague, infer the frontend intent from project context and existing patterns.

- "Add a list page" in an admin or product UI usually means a management table page with page header, filters, toolbar actions, table rows, row actions, pagination, loading, empty, error, and feedback states.
- "Add a CRUD page", "add/delete/edit/view page", `CRUD`, `增删改查`, `新增/编辑`, `管理页面`, `列表页面`, `客户管理`, `<entity>管理`, `任务表`, `字典`, `字典表`, or `<entity>表` in an admin UI means a management table page plus page-owned create/edit modal components by default; use drawers only when requested or already established for the same interaction. Do not inline those form dialogs in the route/view file.
- `字典`, `字典表`, or "dictionary CRUD" in an admin UI is also a standard CRUD management page unless the project clearly uses a different meaning.
- "Add a detail page" usually means a page header with back action, summary area, field groups, related panels/tabs, and secondary actions.
- "Add a form page" usually means grouped fields, validation display, save/cancel actions, submitting state, dirty state when already present in the project, and success/error feedback.
- "Add a card" means use the existing card/panel component or tokenized surface style; do not invent a new radius, shadow, or color treatment.
- "Add a button" means use the existing button component or variant; do not hand-style a one-off button unless the project has no button primitive.
- "Add a dashboard/overview" means follow existing metric/chart/panel density and responsive behavior; do not add marketing-style hero sections.

## Consistency Rules

- Existing project conventions beat defaults from this skill.
- Hard engineering gates beat existing project conventions when the existing code was generated into an obviously non-engineered pattern, such as page-local app-shell/common UI blocks or all-in-one CRUD route/view files.
- Existing component primitives beat newly written HTML/CSS.
- Existing style tokens beat new hard-coded values.
- Existing route/navigation patterns beat new route shapes.
- Existing shared app shell, shared common components, and navigation config beat duplicated page-local layout/common UI.
- Existing table preference patterns beat new column settings implementations.
- Existing UI language and i18n patterns beat the user's chat language.
- Existing state/query/mock patterns beat new ad hoc data handling.
- Existing icon library beats manual SVGs or a new icon dependency.
- Existing chart/animation/WebGL libraries beat adding another library.
- Existing page-component organization beats new folder conventions.
- Page-specific create/edit/detail modals and forms should stay page-owned; intentionally used drawers should stay page-owned too. For admin CRUD create/edit, default to ordinary modals unless the user explicitly requests a drawer or the existing project requires drawers for the same interaction.
- If no page-owned component folder exists for a new CRUD page, create the project-preferred page-owned folder, such as `src/components/pages/<feature>/`, before adding the modal component.
- For entity-table wording such as `任务表`, infer the feature name from the entity, then follow project naming and casing for both route/view and page-owned components.
- Do not add duplicated sidebar/topbar/header/footer/breadcrumb/account/notification/global-action/navigation/menu markup to a new route/view file. If current pages already duplicate common app-shell/layout UI and no central source exists, flag the structure before adding another copy and ask whether to extract shared app shell/common components and navigation config.
- If similar CRUD pages are all-in-one route/view files, do not use them as the implementation template. Use their field/table tone only, then create a page-owned modal/form component and report that the older pages should be normalized.
- Do not wrap UI-library primitives into shared components unless the wrapper centralizes repeated project behavior or configuration.
- Standard CRUD/list pages should include column settings by default. In existing projects, reuse current table preference patterns when present; if absent, add the smallest compatible implementation for the new page when low risk, and avoid refactoring all older tables unless requested.

## Messy Project Triage

Existing projects can be inconsistent without making every request a full refactor. Classify the structural risk before editing.

- Low risk: inconsistencies are local and do not affect the requested change, such as uneven spacing, old class names, or a nearby one-off style. Make the smallest consistent change, avoid adding a new pattern, and mention the debt briefly when useful.
- Medium risk: the inconsistency affects the requested change, such as duplicated sidebar/header/menu, missing shared navigation source, inline CRUD modal forms, or scattered style rules that the new page would need to copy. Stop before extending the pattern and ask whether to normalize first.
- High risk: the project shape is unclear or unsafe to edit, such as multiple competing entry points, global variable conflicts, unclear script load order, duplicated business logic, or styles that unpredictably override each other. Do not modify business pages; provide a concise diagnosis and suggest a normalization task.

If the user declines normalization and still asks for a quick patch, keep the patch local, avoid duplicating more common UI, do not introduce new framework dependencies, and clearly state that the result is temporary and below the skill's engineering standard.

## When To Ask

Ask only when a missing decision affects integration or consistency:

- route path or navigation group cannot be inferred;
- multiple existing patterns conflict;
- requested stack or style conflicts with the current project;
- a global style change versus local customization is ambiguous;
- adding a dependency would change project weight or maintenance.

Do not ask for business rules that are outside frontend engineering. Use neutral mock data and placeholders when domain details are missing.
