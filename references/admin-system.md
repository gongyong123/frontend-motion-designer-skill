# Admin System

Goal: help users complete repeated operational tasks quickly and accurately.

## Default Stack

- Use `Vue3 + Vite + TypeScript + Sass + Tailwind CSS + Naive UI + Pinia + Vue Router` when the user does not care about the stack and no existing project dictates another choice.
- In an existing project, follow the current UI library, state management, request layer, and style system.
- Use Tailwind for layout utilities and spacing, Naive UI for production-grade controls, Sass for app-level styling and tokens.

## Product Defaults

- Use a unified theme foundation: shared color tokens, typography, spacing, border radius, shadows, component density, and state colors.
- Follow the UI language policy from `SKILL.md`: existing project language first, explicit user project language next, default to English when no project or explicit UI-language signal exists. In an empty admin project, a Chinese chat prompt alone should still generate English UI copy.
- Leave an i18n extension point, such as centralized copy keys or a locale-ready structure, but do not install or wire a full i18n system by default.
- Leave theme switching extension points, such as CSS variables, theme tokens, and a theme store shape, but do not build a full skin marketplace unless requested.
- For new empty admin projects and generated standard CRUD/list pages, include a lightweight reusable table column settings capability by default. Keep it small: a shared `ColumnSettings` component or framework equivalent, a column visibility/fixed/width config shape, and local persistence such as `localStorage`. Do not build a heavy table platform.
- Keep future UI designer rules easy to apply by avoiding hard-coded one-off visual values scattered across pages.

## Visual Rules

- Use dense but organized information.
- Prioritize tables, filters, tabs, sidebars, forms, batch actions, and clear state.
- Keep navigation stable and predictable.
- Maintain one app shell. Sidebar, topbar/header, footer placeholder, navigation items, route groups, breadcrumbs, global actions, account menu, notifications, and layout chrome should be owned by shared layout/components/config, not duplicated inside every page.
- Use compact typography and consistent spacing.
- Cards are for repeated items or panels, not decorative page sections.
- Admin systems must look like modern operational software, not legacy admin templates.
- Do not default to black or near-black sidebars. Use light, softly tinted, or restrained branded navigation surfaces unless the user requests a dark console theme.
- Avoid old admin-template composition: dark sidebar, flat gray page background, disconnected white cards, oversized headings, sparse dashboard layouts, and generic blue accents.
- Use a cohesive app shell with tokenized color, active navigation states, clear page hierarchy, polished table/form states, and subtle branded surfaces.
- Use the primary color consistently for intent and selection: primary actions, active menu items, tabs, focus rings, selected rows, switches, and key chart emphasis.
- White cards are acceptable only when they sit in a coherent surface system with deliberate borders, subtle elevation, consistent radii, and meaningful internal hierarchy.
- Prefer borders and soft tonal surfaces over heavy shadows. Keep card radius at 6-8px unless the existing design system says otherwise.

## Modern Admin Baseline

When no brand system is provided, choose a restrained product-appropriate palette instead of a black/white/gray template.

- Common shell structure: `AppShell`, `Sidebar`, `Topbar`, `PageHeader`, `Toolbar`, `MetricCard`, `DataPanel`, `ChartPanel`, `DataTable`, `EmptyState`, and feedback/toast primitives.
- Default surfaces should feel connected: page background, sidebar, topbar, cards, borders, and selected states should come from one token system.
- Use light or softly tinted navigation by default. Dark navigation is reserved for explicit dark-console requests or existing project conventions.
- Keep dashboards work-focused: compact KPI cards, chart panels, recent activity, alerts, and tables should create a useful first screen without hero-style spacing.
- Keep typography practical: page titles are clear but not oversized; card headings and table labels stay compact.
- Give tables and forms complete visual states: hover, selected, focused, disabled, loading, empty, error, success, and pagination where relevant.
- If the first rendered screen reads as "black sidebar + gray background + white cards", revise the palette and shell before finishing.

## Basic Responsive Usability

Do not define a full responsive interaction system until the project has design and interaction specs, but every generated admin page must be basically usable across common widths.

- Avoid obvious global horizontal overflow, incoherent element overlap, clipped form controls, and squeezed or unreadable button text.
- Let dense data regions, especially tables, own their overflow instead of making the whole page scroll sideways.
- Toolbars, filters, action groups, cards, and form rows may wrap or stack conservatively when width is tight.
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

- `list page`, `management page`, `CRUD page`, `列表页`, `管理页`, `增删改查`, `新增/编辑`, `客户管理`, `<entity>管理`, `字典`, `字典表`, `<entity>表`: page header, toolbar, filter/search area, data table, primary action, row actions, pagination, loading state, empty state, error state, and feedback messages. Standard CRUD pages with create/edit actions must extract the create/edit modal into a page-owned component unless the user or existing project explicitly calls for a drawer.
- If the user provides a structured Admin CRUD Page Spec Markdown block or file, use `references/admin-crud-page-spec.md`. Generate optional features such as import, export, clone/copy, batch actions, row selection, detail pages, row expansion, tree rows, and clickable link columns only when the spec enables them or the existing project already requires them.
- `detail page`: page header with back action, summary area, key fields, related panels/tabs, activity/status area, and clear secondary actions.
- `edit page`, `create page`, `form page`: grouped form sections, validation states, save/cancel actions, dirty/submitting states, and success/error feedback.
- `settings page`: grouped settings panels, inline help text, toggles/selects/inputs, save state, and reset/cancel behavior when relevant.
- `log page`, `audit page`: time/filter controls, searchable table or timeline, severity/status tags, detail drawer, empty/loading/error states.
- `monitoring page`: status summary, time range controls, chart panels, alert list, refresh state, and compact operational density.

For existing admin projects, find and follow similar pages before creating a new pattern. If no match exists, use these defaults conservatively and avoid adding business-specific logic that was not requested.

If the similar page violates hard engineering gates, such as page-local app shell markup or inline create/edit forms inside the route/view file, reuse only harmless visual/data conventions. Do not repeat the structural violation.

## Field-Driven Admin Pages

Use this when the user provides field information through a screenshot, uploaded image, table, spreadsheet, JSON, API sample, schema snippet, database column list, or plain text. The goal is to turn fields into a unified frontend admin page while respecting later interaction and design specifications.

When the user provides a structured Admin CRUD Page Spec, use `references/admin-crud-page-spec.md` first. This section still applies for missing field details and natural-language or image-derived fields.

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
- Existing project conventions beat these defaults. Follow current folder naming, casing, colocated component style, and import aliases.
- Existing project conventions do not beat hard engineering gates. If the current admin pages are all-in-one route/view CRUD files, use this request as the moment to stop the pattern and introduce the page-owned component structure or ask for a normalization pass.

## Modal Versus Drawer Defaults

Use ordinary modal dialogs by default in admin systems.

- Without special instructions, create/edit/confirm/detail-light interactions should use a normal modal dialog, not a drawer.
- Use a drawer only when the user asks for `drawer`, `side panel`, `侧边栏`, `侧滑`, or `抽屉`, when the existing project consistently uses drawers for the same interaction, or when the surface is a long contextual detail panel that benefits from preserving table context.
- Do not choose drawers merely because the request says `弹窗`; in Chinese admin usage, `弹窗` defaults to a normal modal.
- Name default CRUD page-owned components accordingly, such as `UserModal.vue`, `TaskModal.vue`, or `DictionaryModal.vue`; use `*Drawer` only when the interaction is intentionally a drawer.

## App Shell And Navigation Organization

Admin layout chrome must be centralized.

- Prefer a shared app layout such as `src/layouts/AdminLayout.*`, `src/components/layout/AppShell.*`, framework `layouts/`, or the existing equivalent.
- In new admin management projects, create explicit shared layout pieces by default: `AdminLayout` or `AppShell`, `Sidebar`, `Topbar` or `Header`, and `Footer`. The footer can be an empty/no-op component when the current UI does not need visible footer content.
- Prefer a single navigation source such as route meta, `src/router`, `src/config/menu`, `src/navigation`, or an existing sidebar config. Adding a page should update that source instead of copying sidebar markup.
- A route/page file should render page content, not duplicate shared app-shell/common UI such as sidebar, topbar/header, footer, breadcrumbs, account menu, notifications, global actions, or global navigation.
- If an existing project has common app-shell/layout/UI markup repeated in multiple page files, treat it as an engineering smell. Do not add another duplicate.
- If the requested change requires touching shared layout/common UI/navigation and no central source exists, pause and tell the user the current structure is inconsistent. Ask whether to first extract shared app shell/common components/navigation config, or to add the page without modifying those shared areas.
- If the user approves the refactor, extract the app shell first, keep route content separate, and preserve existing visual behavior before adding new page-specific work.
- Delivery self-check: after adding an admin page, verify exactly where shared UI and navigation entries live and whether app-shell/common UI markup was duplicated. Fix duplication before finishing when the change is safely local; otherwise report the issue and ask for the refactor decision.
- Never update every page's shared UI or navigation manually to add one new cross-page item. That is a sign the layout/common components are incorrectly duplicated and should be centralized first.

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
- If the user asks for column show/hide, column settings, user-level table preferences, or "all lists should support column configuration", then add or normalize a shared component/persistence helper across the intended scope.
- Keep persistence local and frontend-only unless the user explicitly asks for server-side user preferences.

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
