# Admin System

Goal: help users complete repeated operational tasks quickly and accurately.

## Default Stack

- Use `Vue3 + Vite + TypeScript + Sass + Tailwind CSS + Naive UI + Pinia + Vue Router` when the user does not care about the stack and no existing project dictates another choice. Naive UI is a default library choice, not a forced choice when the user or project selects another UI system.
- In an existing project, follow the current UI library, state management, request layer, and style system.
- Use Tailwind for layout utilities and spacing, the selected UI library for production-grade controls, and Sass only for app-level layout styles when useful.

## Minimal Admin Initialization

- For empty admin initialization without supplied business modules/specs, scaffold only the shared admin shell, a login/auth entry, and an Overview page. Do not add fake Users, Settings, Orders, Permissions, Workspaces, or other business pages as filler.
- If the prompt explicitly limits scope to login and overview, router/menu/view files must honor that exact scope. Extra generated pages are a failure even if they are visually polished.
- Demo data in the Overview page should be neutral shell/status data only, such as service health placeholders or empty-state cards. Avoid fake records with names, emails, roles, regions, orders, invoices, or settings unless the user supplied that domain.
- The Overview page may be minimal, but it must be visually stable. Do not ship metric/status/readiness cards where labels, large values, badges, or progress labels overlap or collide. Prefer simple vertical card stacks or grid cards with `gap`, `minmax`, `min-width: 0`, and wrapping behavior over clever single-line metric compositions.
- If neutral Overview content starts to create layout risk, simplify it. A clean empty-state/readiness panel is better than a broken KPI row.

## Product Defaults

- For admin visuals, follow this priority: existing project UI library/design system first; explicit user-selected UI library second; empty admin default stack's UI library third. Do not create a custom UI token system, custom color palette, custom radius scale, custom table skin, or custom button styling unless the user provides a UI spec or the existing project already has one.
- For empty admin projects with no brand color, keep the default primary theme blue, not the UI library's unrelated default accent. Use `#2F63F6` as the default admin primary color, with nearby hover/focus/pressed values derived from it. For Naive UI, explicitly configure the theme common primary colors so default green buttons, links, active states, and checkboxes do not appear.
- Follow the UI language policy from `SKILL.md`: explicit user instruction to set/change project UI language first, existing project language next, then explicit structured spec language only when no existing project language exists or the user says the spec language is final UI copy. Default to English when no project or explicit UI-language signal exists. In an empty admin project, a Chinese chat prompt alone should still generate English UI copy. In an existing English admin project, Chinese labels from a backend CRUD spec must be translated/adapted to English UI copy.
- Apply `references/admin/layout-guidelines.md` as the default admin layout and interaction contract. It defines shell placement, CRUD layout, action placement, advanced filter behavior, and content-region rules; it does not override the selected UI library's visual styling.
- Leave an i18n extension point, such as centralized copy keys or a locale-ready structure, but do not install or wire a full i18n system by default.
- For new empty admin projects and generated standard CRUD/list pages, include a lightweight reusable table column settings capability by default. Keep it small: a shared `ColumnSettings` component or framework equivalent, a column visibility/fixed/width config shape, and local persistence such as `localStorage`. Do not build a heavy table platform.
- For CRUD/list pages, centralize table field metadata so table columns, mock/API row data, cell renderers, and column settings are all derived from the same keys. Do not create independent table data and column-settings lists that can drift apart.
- Keep future UI designer rules easy to apply by avoiding hard-coded one-off visual values scattered across pages. Layout classes are acceptable; custom component skinning should wait for an explicit UI spec.

## Visual Rules

- Use dense but organized information.
- Prioritize tables, filters, tabs, sidebars, forms, batch actions, and clear state.
- Keep navigation stable and predictable.
- Maintain one app shell. Sidebar, topbar/header, optional footer when present, navigation items, route groups, breadcrumbs, global actions, account menu, notifications, and layout chrome should be owned by shared layout/components/config, not duplicated inside every page.
- Use the existing or selected UI library's typography, buttons, inputs, selects, tables, modals, pagination, and tags by default.
- Cards/panels are for real surfaces such as tables, forms, and repeated panels, not decorative wrappers around the entire page.
- Admin systems must look like modern operational software, not legacy admin templates.
- Do not default to black or near-black sidebars. Use light, softly tinted, or restrained branded navigation surfaces unless the user requests a dark console theme.
- Avoid old admin-template composition: dark sidebar, flat gray page background, disconnected white cards, oversized headings, sparse dashboard layouts, and generic blue accents.
- Use a cohesive app shell and clear page hierarchy while relying on the selected UI library for component-level visual states.
- Use the selected UI library's configured theme primary color for primary actions, active menu states, selected controls, and the sidebar account avatar background. For empty admin projects without a brand color, configure that primary color to the default admin blue `#2F63F6`.
- Do not wrap the full page content area in a white card/background. The page background should remain visible; only tables, forms, panels, and similar components render their own white surfaces.

## Modern Admin Baseline

When no brand system is provided, rely on the existing or selected UI library's component defaults and these layout rules instead of inventing a custom palette. For empty admin projects, set the primary accent to default admin blue `#2F63F6` while keeping other component visuals from the selected UI library. If the user explicitly chooses no UI library, keep the same layout rules and create a clean, restrained visual style without pretending a library exists.

- Common shell structure: `AppShell`, `Sidebar`, `Topbar`, `PageHeader`, `Toolbar`, `MetricCard`, `DataPanel`, `ChartPanel`, `DataTable`, `EmptyState`, and feedback/toast primitives.
- Use light or softly tinted navigation by default. Dark navigation is reserved for explicit dark-console requests or existing project conventions.
- Keep dashboards work-focused: compact KPI cards, chart panels, recent activity, alerts, and tables should create a useful first screen without hero-style spacing.
- Keep typography practical: page titles are clear but not oversized; card headings and table labels stay compact. For standard admin page titles, use `#13121A`, `16px`, and `700` when that dark title treatment is readable against the current background.
- Give tables and forms complete visual states: hover, selected, focused, disabled, loading, empty, error, success, and pagination where relevant.
- If the first rendered screen reads as "black sidebar + gray background + white cards", revise the palette and shell before finishing.

## Basic Responsive Usability

Do not define a full responsive interaction system until the project has design and interaction specs, but every generated admin page must be basically usable across common widths.

- Avoid obvious global horizontal overflow, incoherent element overlap, clipped form controls, and squeezed or unreadable button text.
- In empty admin scaffolds, explicitly check the Overview page for overlap: metric card label/value/badge text must remain separated, progress labels must stay inside or adjacent to the progress track without covering unrelated text, and long descriptions must wrap inside their container.
- Admin shell scrolling must be scoped: Main content and Sidebar navigation are independent scroll regions. Ordinary page-content scrolling should not move the Topbar or the whole Sidebar; overflowing menus should scroll inside the Sidebar navigation area without moving Main content. In typical shell CSS this means `html`, `body`, the app mount node, and/or root app shell explicitly fill the viewport, the shared shell owns `height: 100vh` or `height: 100dvh` plus `overflow: hidden`, the Topbar has a fixed shell height, the main content region owns `height: calc(100vh - topbarHeight)` or a grid/flex equivalent plus `overflow: auto`, and Sidebar menu content owns its own `overflow-y: auto` without moving the sidebar account/brand areas. A short Sidebar/account block that stops above the viewport bottom is invalid.
- Let dense data regions, especially tables, own their overflow instead of making the whole page scroll sideways.
- Avoid horizontal scrollbars on `html`, `body`, app root, app shell, or main page. If a table needs horizontal overflow, keep it inside the table container.
- Toolbars, filters, action groups, cards, and form rows may wrap or stack conservatively when width is genuinely tight. For standard admin CRUD pages, 1366px and 1400px desktop widths are not considered tight enough to wrap `Reset` or `Advanced` to a second filter row; reduce visible filters and use the advanced filter modal instead.
- Modals should fit within the viewport with sensible max width and inner scrolling when content is long.
- Do not claim completion after checking only one desktop viewport if the layout visibly breaks at tablet or mobile widths.

## Motion Rules

- Motion intensity should be low.
- Use fast feedback: hover, active, selection, loading, modal open, drawer open when explicitly used, row expansion.
- Typical duration: 120-220ms.
- Use skeletons, inline spinners, optimistic feedback, and clear disabled states.
- Keep layout stable; hover must not shift table columns or toolbar positions.

## Good Patterns

- Filter bar with clear active chips.
- Table rows with subtle hover and selected state.
- Modal fade + slight scale; drawer slide only when a drawer is explicitly requested or already established.
- Form validation with clear inline messages.
- Empty state with one primary action.

## Page Intent Defaults

When a user asks for a broad admin page, map the wording to a standard frontend pattern before building.

- `list page`, `management page`, `CRUD page`, `列表页`, `管理页`, `增删改查`, `新增/编辑`, `客户管理`, `<entity>管理`, `字典`, `字典表`, `<entity>表`: use the fixed default CRUD list layout from `references/admin/layout-guidelines.md`: page header with left title and right page-level actions, toolbar with left filters and right table tools, table surface, right-side row actions, and bottom-right pagination. Standard CRUD pages with create/edit actions must extract the create/edit modal into a page-owned component unless the user or existing project explicitly calls for a drawer.
- If the user provides a structured Admin CRUD Page Spec Markdown block or file, use `references/admin/crud-page-spec.md`. Generate optional features such as import, export, clone/copy, batch actions, row selection, detail pages, detail tabs, related cards/tables, row expansion, tree rows, and clickable link columns only when the spec enables them or the existing project already requires them. Use `references/admin/layout-guidelines.md` for CRUD/list layout and `references/admin/detail-layout-guidelines.md` for detail page/tabs layout.
- `detail page`: object header with resource label, display name, icon-only created/updated metadata values, configurable object actions, route-driven tabs, key-value detail card, related panels/tables/cards, activity/status area, and clear secondary actions.
- `edit page`, `create page`, `form page`: grouped form sections, validation states, save/cancel actions, dirty/submitting states, and success/error feedback.
- `settings page`: grouped settings panels, inline help text, toggles/selects/inputs, save state, and reset/cancel behavior when relevant.
- `log page`, `audit page`: time/filter controls, searchable table or timeline, severity/status tags, detail drawer, empty/loading/error states.
- `monitoring page`: status summary, time range controls, chart panels, alert list, refresh state, and compact operational density.

For existing admin projects, find and follow similar pages before creating a new pattern. If no match exists, use these defaults conservatively and avoid adding business-specific logic that was not requested.

If the similar page violates hard engineering gates, such as page-local app shell markup or inline create/edit forms inside the route/view file, reuse only harmless visual/data conventions. Do not repeat the structural violation.

## Field-Driven Admin Pages

Use this when the user provides field information through a screenshot, uploaded image, table, spreadsheet, JSON, API sample, schema snippet, database column list, or plain text. The goal is to turn fields into a unified frontend admin page while respecting later interaction and design specifications.

When the user provides a structured Admin CRUD Page Spec, use `references/admin/crud-page-spec.md` first. This section still applies for missing field details and natural-language or image-derived fields.

1. Extract a neutral field model first:
   - field key or inferred key;
   - display label;
   - likely value type, such as text, number, amount, date, datetime, boolean, status, enum, tag, image, file, phone, email, URL, long text, or relation;
   - whether the field looks suitable for table display, filtering, form input, detail view, or status/tag rendering.
2. Preserve user-provided labels and ordering when reasonable. Normalize code identifiers to the project's naming style.
3. If the source is an image or screenshot, infer only visible field information. Do not invent missing columns, hidden form sections, or business rules.
4. Map fields to frontend surfaces:
   - table columns: important identity, status, time, owner, amount/count, and concise descriptive fields;
   - filters: searchable text, status/enum, date ranges, owner/category, and high-value fields visible in existing project patterns;
   - form fields: visible editable fields with suitable controls, validation display, disabled/submitting states, and grouped layout when there are many fields;
   - detail view: field groups, descriptions, status tags, timestamps, and related panels only when the existing project has such patterns;
   - mock data: create neutral values matching the inferred value types.
5. Apply later user-provided interaction and design specifications as higher priority than these defaults.
6. In existing projects, reuse current table, filter, form, detail, modal, intentional drawer, status tag, enum, upload, date picker, and validation patterns.
7. If multiple field mappings are plausible and affect frontend structure, choose the smallest standard admin pattern. Ask only if the ambiguity blocks frontend implementation quality.

Do not infer backend contracts, persistence semantics, permissions, approval flows, billing rules, real validation rules, or hidden domain logic from fields alone. Use frontend placeholders and mock data unless the user provides those requirements.

## Field Type Confidence

Field type inference must be confidence-aware. Do not force uncertain screenshot fields into precise controls just to finish faster.

- High confidence: declared OpenAPI/JSON Schema/TypeScript/database types, explicit enum lists, stable JSON sample value types, or strong name-plus-value evidence such as `enabled: true`. Use the matching control directly.
- Medium confidence: screenshot/table fields with suggestive labels and samples, such as `状态`, `类型`, `等级`, `金额`, `创建时间`, or `是否启用`. Present a concise field mapping for user confirmation before implementation when it materially affects form controls or filters.
- Low confidence: blurry screenshots, missing samples, generic names such as `value`, `type`, `code`, mixed sample types, or fields where the control could be string, enum, boolean, number, or date. Prefer conservative text input/display, or ask for confirmation if the choice affects the page structure.

Suggested confirmation format:

```text
I read the fields this way:
- Order No: string, table/search
- Status: enum/status, select filter and tag
- Amount: amount, numeric display/input
- Created At: datetime, date range filter
- Remark: long text, textarea/detail

Tell me what to change. If this is not clear yet, I will continue with this conservative mapping and keep the field config easy to update.
```

If the user confirms, says "先这样", "暂时不明确", or otherwise accepts the guess, proceed with the conservative mapping. Keep field configuration centralized so later type corrections are easy. If the user provides an API documentation URL and endpoint, inspect the documented response schema or sample response before mapping fields; prefer declared schema types over visual screenshot inference.

## Admin Page Component Organization

Keep admin pages maintainable by separating page-owned components from shared components.

- Shared reusable primitives belong in the project's shared component area, such as `src/components`, `src/shared/components`, `components/ui`, or the existing equivalent. Examples: base buttons, cards, data tables, form items, empty states, status tags, upload controls, and common layout primitives.
- Business page components belong near the page or in a page-scoped components folder. Examples: user create/edit modal, order detail drawer when intentionally used, role assignment panel, product filter form, page-specific batch action bar.
- For a page such as `src/views/user.vue`, prefer a page-owned component path outside `views` when the project has no existing convention, such as `src/components/pages/user/UserModal.vue`, `src/components/pages/user/UserFilter.vue`, or the framework equivalent. If the page-owned folder does not exist, create it.
- Avoid creating new `components` folders inside `views` by default. Use `src/views/user/components/UserModal.vue` only when the existing project already uses that convention.
- Do not put page-specific modals, intentionally used drawers, field forms, or table action panels into global shared components unless they are genuinely reused across multiple pages.
- For standard CRUD pages, do not implement create/edit/detail modal markup and form logic inline inside the route/view file. Extract it into a page-owned component and pass data/events through clear props/emits/callbacks according to the framework.
- This extraction is required even when the user only says `CRUD`, `增删改查`, `新增/编辑`, `列表页面`, `管理页面`, `客户管理`, `<entity>管理`, `任务表`, `字典`, `字典表`, or another `<entity>表` phrase and does not explicitly mention "modal", "drawer", or "component".
- For entity-table wording such as `任务表` or `字典表`, infer the feature entity from the wording, such as `task` or `dictionary`, then create the page-owned folder and component using the project's naming style, for example `src/components/pages/task/TaskModal.vue`, `src/components/pages/dictionary/DictionaryModal.vue`, or the framework equivalent.
- The route/view file should orchestrate page state, filters, table data, and modal open/edit mode; the page-owned modal component should own form layout, validation display, submit/cancel UI, and local form state.
- For CRUD pages that also have detail pages, extract reusable list/table panels from the page when those panels are needed in detail tabs. The reusable panel should contain search/filter/table/pagination behavior but not the page-level header action group such as Create/Import/Export.
- Detail route/view files should orchestrate route params, active tab, detail loading, and composition. Page-owned detail components should own entity-specific detail cards, related panels, and related tab content. Shared field renderers, key-value cards, related summary cards, and related table panels can be shared only when they are truly reused.
- Related entity create/edit components should support contextual default values through props/callback arguments such as `defaultValues` or the existing project equivalent. Prefill matching form fields and ignore unmatched default keys.
- If a detail tab reuses a related list/table panel, the reuse should not make the implementation harder to maintain. Prefer reusable panels when the related list already exists or can be cleanly extracted; otherwise implement the smallest page-owned related table component that still follows the same field/action/default-value contracts.
- Every visible action configured for a detail page, detail card, related table, or related tab must be wired to its configured behavior. If the project cannot safely implement that behavior, omit the action and explain the limitation rather than rendering a dead button.
- Existing project conventions beat these defaults. Follow current folder naming, casing, colocated component style, and import aliases.
- Existing project conventions do not beat hard engineering gates. If the current admin pages are all-in-one route/view CRUD files, use this request as the moment to stop the pattern and introduce the page-owned component structure or ask for a normalization pass.

## Modal Versus Drawer Defaults

Use ordinary modal dialogs by default in admin systems.

- Without special instructions, create/edit/confirm/detail-light interactions should use a normal modal dialog, not a drawer.
- Use a drawer only when the user asks for `drawer`, `side panel`, `侧边栏`, `侧滑`, or `抽屉`, when the existing project consistently uses drawers for the same interaction, or when the surface is a long contextual detail panel that benefits from preserving table context.
- Do not choose drawers merely because the request says `弹窗`; in Chinese admin usage, `弹窗` defaults to a normal modal.
- Name default CRUD page-owned components accordingly, such as `UserModal.vue`, `TaskModal.vue`, or `DictionaryModal.vue`; use `*Drawer` only when the interaction is intentionally a drawer.
- Ordinary admin modals must follow the modal sizing rules from `references/admin/layout-guidelines.md`: roughly 400px for confirm, 520px for lightweight create/edit, and 720px for larger but still modal-sized tasks.
- Do not generate full-width or viewport-width create/edit modals by default. `width: 100%`, `width: 100vw`, `max-width: none`, or a desktop modal that visually spans the page is invalid for standard CRUD.
- If using a UI library, set the actual modal content width through the library's supported props/styles/classes and verify the resolved DOM. Many libraries portal/teleport/append modal nodes to `body`, so page-scoped CSS can miss the real modal content. A modal that is theoretically sized in wrapper code but still renders full width does not pass.
- If a form is too complex for a 720px modal, choose a drawer or standalone page only when the user asks, the existing project pattern supports it, or the task complexity justifies it; do not silently turn ordinary CRUD modals into full-screen dialogs.

## App Shell And Navigation Organization

Admin layout chrome must be centralized.

- Prefer a shared app layout such as `src/layouts/AdminLayout.*`, `src/components/layout/AppShell.*`, framework `layouts/`, or the existing equivalent.
- In new admin management projects, create explicit shared layout pieces by default: `AdminLayout` or `AppShell`, `Sidebar`, and `Topbar` or `Header`.
- When the user has not specified another admin shell layout, use the default admin shell from `references/admin/layout-guidelines.md`: sidebar owns brand, navigation, bottom account summary, and logout; topbar owns breadcrumbs on the left and notifications/global icons on the right.
- Do not create a `Footer` component for an empty admin scaffold by default. Create or preserve a footer only when the user asks for it, the existing project already has one, or the product needs visible persistent bottom actions.
- Prefer a single navigation source such as route meta, `src/router`, `src/config/menu`, `src/navigation`, or an existing sidebar config. Adding a page should update that source instead of copying sidebar markup.
- A route/page file should render page content, not duplicate shared app-shell/common UI such as sidebar, topbar/header, footer, breadcrumbs, account menu, notifications, global actions, or global navigation.
- Default sidebar composition for new admin projects: top brand/logo area, middle navigation list, bottom account area with avatar/name/secondary identifier and logout action. Do not put the main account block and logout as primary topbar content by default.
- Default topbar composition for new admin projects: left breadcrumb trail or current location, right notification bell and other global icon actions. Do not move breadcrumbs into the page content header by default when the shared topbar exists.
- In empty admin scaffolds, placing the user name/email/account identity or logout in the Topbar right side is invalid unless the user explicitly requests a header account menu or the existing project already uses that shell pattern.
- Sidebar brand area and Topbar must have matching heights in new admin scaffolds. Align the brand row baseline and vertical center with the topbar content row.
- Sidebar bottom account avatar uses the selected UI library's theme primary color by default. If there is no UI library, use the app's central primary color variable if present, otherwise choose one restrained primary color and keep it centralized.
- Content area should fill the available width and use 24px horizontal padding by default. Do not constrain ordinary CRUD pages to a narrow centered column.
- Page titles do not include subtitles by default.
- If an existing project has common app-shell/layout/UI markup repeated in multiple page files, treat it as an engineering smell. Do not add another duplicate.
- If the requested change requires touching shared layout/common UI/navigation and no central source exists, pause and tell the user the current structure is inconsistent. Ask whether to first extract shared app shell/common components/navigation config, or to add the page without modifying those shared areas.
- If the user approves the refactor, extract the app shell first, keep route content separate, and preserve existing visual behavior before adding new page-specific work.
- Delivery self-check: after adding an admin page, verify exactly where shared UI and navigation entries live and whether app-shell/common UI markup was duplicated. Fix duplication before finishing when the change is safely local; otherwise report the issue and ask for the refactor decision.
- Shell self-check for new admin scaffolds: verify account/logout lives in the Sidebar bottom area, breadcrumbs/current location live in Topbar left, and notifications/global icon actions live in Topbar right. Do not claim completion if account/logout is still in the Topbar by default.
- Never update every page's shared UI or navigation manually to add one new cross-page item. That is a sign the layout/common components are incorrectly duplicated and should be centralized first.

## UI Library Defaults

The selected UI library is the default visual source for admin component styling. Naive UI is only the default library for empty admin projects when the user gives no stack or UI-library preference.

- Do not override the selected UI library's component radius, height, padding, table skin, tag colors, modal style, or pagination style just to match an internal custom spec.
- In empty admin projects without a brand color, overriding the UI library primary accent to `#2F63F6` is required and is not considered custom component skinning. It prevents accidental library-default colors, such as Naive UI green, from becoming the product theme.
- When using Naive UI in an empty admin project, set theme overrides through `NConfigProvider` or the project's theme entry, for example:

  ```ts
  const themeOverrides = {
    common: {
      primaryColor: '#2F63F6',
      primaryColorHover: '#4D7CFF',
      primaryColorPressed: '#2452D9',
      primaryColorSuppl: '#6A8CFF'
    }
  }
  ```

  Keep this as the central theme source. Do not patch individual button/link/menu colors page by page.
- Use custom CSS primarily for shell layout, grid/flex alignment, content padding, region width, fixed/scroll behavior, and overflow handling.
- Use the selected UI library's primary button variant for page-level actions, including create/add, import/export, batch export, and template download.
- Use the selected UI library's outlined/ghost primary button variant for toolbar/table-tool actions such as the `Columns` button by default. In Naive UI, this maps to `n-button type="primary" ghost`. Do not use neutral/default/secondary styling for `Columns` unless the existing project's `secondary` table-tool variant is visibly the same as primary ghost/outline.
- Do not add a Refresh button by default.
- Standard CRUD/list page headers do not show subtitles by default. Do not place result counts, mock/source labels, or helper descriptions under the page title unless the user explicitly asks or the existing reusable layout requires it.
- Standard CRUD/list tables should have only one visible container/table outline. If a bordered table surface/card wraps the table, disable the inner table's outer border; for Naive UI, prefer `bordered=false` or the equivalent actual rendered DOM/CSS.
- If the user later provides UI token details, apply them as an explicit custom design layer on top of this layout contract.

## Default Admin Error Pages

New admin systems should include standard error routes and pages by default.

- Include 403, 404, and 405 pages in a shared error-page area, such as `src/views/error/403.*`, `src/views/error/404.*`, `src/views/error/405.*`, or the existing framework equivalent.
- Wire routes for forbidden, not found, and method-not-allowed states using the project's router conventions.
- Error pages should use the shared admin shell when the user is already inside the app, but login/public routes may render them without the shell if that matches the project.
- Keep error pages generic and frontend-focused: title, concise message, primary navigation action, optional secondary action, and no invented permission/business model.
- In existing projects, reuse existing error-page structure before adding new files. If only some of 403/404/405 exist, add the missing ones consistently.

## Table Link Column Interactions

Admin CRUD content specs and design rules are complementary.

- `references/admin/crud-page-spec.md` defines which table fields are clickable and how targets/params are resolved.
- `references/admin/layout-guidelines.md` defines where clickable cells fit in the CRUD layout; visual link styling should follow the existing or selected UI library/project style.
- Only fields configured as `link`/`clickable`, with `Link Entity`, or with `Link Route Hint` should navigate. Do not make every colored value clickable.
- If a link target cannot be resolved from router/menu/page/API facts, render a non-navigating value or project-standard placeholder instead of inventing a route.

## Shared Component Decisions

Create shared admin components only when they reduce real repeated work or centralize project-wide behavior. Do not wrap a UI library just to rename a one-line API.

- Prefer direct UI-library calls when the project library already provides a simple, consistent primitive. For example, if Naive UI message, dialog, modal, form, or table usage is already standardized and concise, call it directly.
- Create a shared wrapper/composable when the project needs repeated configuration, consistent copy, standard icons, unified sizing, analytics hooks, permission-aware disabled states, or standardized error/loading behavior.
- Good shared candidates in admin systems can include confirm helpers, status tags, empty states, table shells, filter bars, page headers, and form section wrappers, but only when they are used across multiple pages or encode a project rule.
- Keep business-specific modals and forms page-owned even if they use shared primitives internally.
- Before adding a shared component, search for existing equivalents and follow their API style.

## Table Column Settings

Column visibility and ordering are standard admin list ergonomics and should be part of generated CRUD/list page logic by default.

- Empty admin project scaffolding: create a lightweight shared column settings component and persistence helper by default, then wire it into CRUD/list/management table pages.
- Generated standard CRUD/list pages: include column settings by default unless the spec explicitly disables it or the existing project has a clear reason not to.
- Existing admin project with a column settings or table preference capability: reuse the existing component, composable, store, or table-library feature.
- Existing admin project without this capability: add the smallest compatible column settings implementation for the new page and place shared code in the project's shared component/helper area when the structure is low risk. Do not refactor all older tables unless requested.
- If the existing project structure is medium/high risk, follow messy-project triage before introducing shared table preference code.
- Before creating new code, search for existing names and patterns such as `ColumnSettings`, `TableColumnSettings`, `ColumnVisibility`, `TablePreferences`, `useColumnSettings`, `useTableColumns`, table toolbar components, or UI-library table preference APIs. Reuse the existing implementation when present.
- Column settings must have a collapsed default state. The table toolbar should show a compact trigger, not a visible vertical or horizontal list of every column name.
- Put the column list, checkboxes, reorder controls, and fixed-column controls inside a popover/dropdown/modal/drawer or the existing table-preference surface. Do not include a `Reset columns` button by default.
- If no UI library component is chosen yet, prefer a small popover/dropdown anchored to the `Columns` trigger for simple show/hide and reorder controls.
- A generated column settings surface must be functional, not decorative. Each configurable column must render with a checkbox, switch, or existing equivalent control that reflects current visibility and changes the actual rendered table columns when toggled.
- Column settings must be bound to the actual rendered table columns. If opening the `Columns` control shows no field options, or toggling an option does not affect the table, the implementation is incomplete.
- A popover/dropdown that contains only plain column labels, or plain labels plus a `Reset columns` button, is invalid. The user must be able to select/deselect columns, see current selected state, and observe the table update.
- The implementation must keep a column config shape with at least `key`, `label`, and `visible` or equivalent. Optional fields such as `disabled`, `fixed`, `width`, and `order` are allowed when supported by the project.
- On first initialization, every configurable table data column must be checked and visible by default. Do not hide columns such as `Updated At` by default unless the user/spec explicitly marks them hidden or the existing project has a clear hidden-by-default convention.
- Exclude selection and actions columns from user show/hide by default. Keep at least one data column visible; required identity columns may be disabled from hiding when the project pattern needs them.
- Persist local preferences by storage key when provided. Persistence should record the user's checkbox choices after interaction; an untouched table starts with all configurable columns visible.
- For Naive UI, use controls such as `NPopover`/`NDropdown` with `NCheckbox`/`NCheckboxGroup` or the existing project equivalents. Do not render a raw text list in the popover.
- For React/Ant Design, Element Plus, Arco, Mantine, shadcn/ui, or vanilla JS, apply the same contract with that stack's checkbox/menu/popover primitives.
- If the user asks for column show/hide, column settings, user-level table preferences, or "all lists should support column configuration", then add or normalize a shared component/persistence helper across the intended scope.
- Keep persistence local and frontend-only unless the user explicitly asks for server-side user preferences.
- Completion self-check: verify the table renders business data headers/cells, open the column settings trigger, verify controls for those same data columns are visible, toggle at least one non-required data column, confirm the table column appears/disappears, then reset/reload as appropriate and confirm defaults or persisted preferences. Do not claim completion if this check fails.

## Avoid

- Big marketing heroes.
- Scroll storytelling.
- Decorative parallax.
- Large animated backgrounds.
- Motion that slows repeated work.
- Near-black default sidebars without a deliberate dark theme.
- Flat gray pages filled with isolated white cards.
- Generic blue buttons that are disconnected from the rest of the theme.
- Oversized dashboard headings or card spacing that makes operational views feel empty.
