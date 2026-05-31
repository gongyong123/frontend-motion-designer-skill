# Admin System

Goal: help users complete repeated operational tasks quickly and accurately.

## Default Stack

- Use `Vue3 + Vite + TypeScript + Sass + Tailwind CSS + Naive UI + Pinia + Vue Router` when the user does not care about the stack and no existing project dictates another choice.
- In an existing project, follow the current UI library, state management, request layer, and style system.
- Use Tailwind for layout utilities and spacing, Naive UI for production-grade controls, Sass for app-level styling and tokens.

## Product Defaults

- Use a unified theme foundation: shared color tokens, typography, spacing, border radius, shadows, component density, and state colors.
- If the user does not explicitly request multilingual content, write UI copy in English by default.
- Leave an i18n extension point, such as centralized copy keys or a locale-ready structure, but do not install or wire a full i18n system by default.
- Leave theme switching extension points, such as CSS variables, theme tokens, and a theme store shape, but do not build a full skin marketplace unless requested.
- Keep future UI designer rules easy to apply by avoiding hard-coded one-off visual values scattered across pages.

## Visual Rules

- Use dense but organized information.
- Prioritize tables, filters, tabs, sidebars, forms, batch actions, and clear state.
- Keep navigation stable and predictable.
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

## Motion Rules

- Motion intensity should be low.
- Use fast feedback: hover, active, selection, loading, drawer/modal open, row expansion.
- Typical duration: 120-220ms.
- Use skeletons, inline spinners, optimistic feedback, and clear disabled states.
- Keep layout stable; hover must not shift table columns or toolbar positions.

## Good Patterns

- Filter bar with clear active chips.
- Table rows with subtle hover and selected state.
- Modal/drawer fade + slight scale or slide.
- Form validation with clear inline messages.
- Empty state with one primary action.

## Page Intent Defaults

When a user asks for a broad admin page, map the wording to a standard frontend pattern before building.

- `list page`, `management page`, `CRUD page`: page header, toolbar, filter/search area, data table, primary action, row actions, pagination, loading state, empty state, error state, and feedback messages.
- `detail page`: page header with back action, summary area, key fields, related panels/tabs, activity/status area, and clear secondary actions.
- `edit page`, `create page`, `form page`: grouped form sections, validation states, save/cancel actions, dirty/submitting states, and success/error feedback.
- `settings page`: grouped settings panels, inline help text, toggles/selects/inputs, save state, and reset/cancel behavior when relevant.
- `log page`, `audit page`: time/filter controls, searchable table or timeline, severity/status tags, detail drawer, empty/loading/error states.
- `monitoring page`: status summary, time range controls, chart panels, alert list, refresh state, and compact operational density.

For existing admin projects, find and follow similar pages before creating a new pattern. If no match exists, use these defaults conservatively and avoid adding business-specific logic that was not requested.

## Field-Driven Admin Pages

Use this when the user provides field information through a screenshot, uploaded image, table, spreadsheet, JSON, API sample, schema snippet, database column list, or plain text. The goal is to turn fields into a unified frontend admin page while respecting later interaction and design specifications.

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
6. In existing projects, reuse current table, filter, form, detail, modal/drawer, status tag, enum, upload, date picker, and validation patterns.
7. If multiple field mappings are plausible and affect frontend structure, choose the smallest standard admin pattern. Ask only if the ambiguity blocks frontend implementation quality.

Do not infer backend contracts, persistence semantics, permissions, approval flows, billing rules, real validation rules, or hidden domain logic from fields alone. Use frontend placeholders and mock data unless the user provides those requirements.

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
