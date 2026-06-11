# Admin Detail Layout Guidelines

Use this file for default admin object detail pages, especially when an Admin CRUD Page Spec enables detail pages or detail tabs. It intentionally defines layout and interaction contracts, not a custom visual skin. Component styling follows the existing or selected UI library; for empty admin projects with no stack preference, Naive UI is the default selected library.

## Detail Route Contract

Detail pages use an object route plus tab child segment.

```text
/<module>/<entities>/:id/
/<module>/<entities>/:id/<tab>/
```

Examples:

```text
/dcim/sites/3/          -> opens the default first tab, usually the entity detail tab
/dcim/sites/3/contacts/ -> opens the contacts related tab
```

- The first tab is the entity detail tab and is the default route when no tab segment is present.
- Other tabs must be addressable through route paths, route names, params, or the existing router's child-route convention.
- The active tab should be derived from the route. Browser refresh, copy URL, back/forward, and direct navigation must preserve the active tab.
- The detail route id should use the project's existing id param convention, such as `:id`, `:siteId`, or `:slug`.
- Do not keep tab state only in local component state when the project has a router.

## Object Header

The detail page header is an object identity area.

```text
Detail Header
├─ Left
│  ├─ resource/menu label in theme primary color
│  ├─ object display name
│  └─ created/updated metadata
└─ Right
   └─ back action + configurable object action group
```

- The first line on the left shows the resource/menu label, such as `Sites` or `Orders`, in the selected UI library's configured theme primary color or existing project link/accent style. Do not put this label inline with created/updated metadata.
- If the resource/menu label renders as neutral/dark text while a theme primary color exists, the detail header is incomplete. This label is the detail page's contextual navigation signal and must inherit the configured primary/link color.
- The second line shows the object display name, such as `Shanghai DC1`.
- The third line section must include both created-time and updated-time metadata rows when `Detail Page.Enabled: yes`.
  - Use compact icons (for example `Calendar`/`CalendarPlus` for created time and `Clock`/`History` for updated time, or project equivalents) plus value text.
  - Resolve from common aliases: `createdAt`, `created_at`, `createdTime`, `created_time`, `updatedAt`, `updated_at`, `updatedTime`, `updated_time`.
  - If a key is unresolved, render a safe `-` placeholder, but do not omit the row.
- Never render `Created` / `Updated` as literal metadata labels; always use icon-driven value display unless project-level conventions explicitly require a different pattern.
- In generated markup, the object-header metadata row should look conceptually like `<IconCreated /> 2026-06-11 16:34` and `<IconUpdated /> 2026-06-11 17:18`. Markup such as `<span>Created 06/11/2026, 04:34 PM</span>` is invalid.
- Back navigation should not be a weak pure text line above the object title. Prefer a secondary/ghost button or icon+text action in the header right action area, or the existing project back-action pattern. It should be visually discoverable but secondary to object actions.
- Header right actions are fully configurable from the spec. Do not hard-code actions such as Bookmark, Subscribe, Clone, Edit, or Delete unless they are enabled in the spec or already required by the existing project pattern.
- Header actions use the selected UI library's button variants. Common object actions can use primary/default variants; destructive actions such as Delete use danger/error styling.
- If too many actions are configured for one line, use the existing overflow/dropdown pattern instead of wrapping actions into visually scattered rows.

## Tabs

- Render tabs directly below the object header.
- The first tab is the default detail tab and should normally use the singular entity/menu label, such as `Site`, `Device`, or `Order`.
- Other tabs represent related resources, such as contacts, images, locations, devices, journal, or changelog.
- Tab badges/counts are generated only when the spec provides count fields, count API paths, or existing project conventions support them.
- Tab badges are neutral informational counts, not danger indicators. They should use the selected UI library's primary/theme color or existing neutral count style, not red/error styling unless the count represents an alert/error/danger state.
- Tab badge size should be visually smaller than the tab label and sit close to the label with about 4px spacing or the selected UI library's equivalent compact gap.
- Tab badge values must match the actual related data count or total for that tab. Do not hard-code decorative badge values.
- Tab badge values must be calculated from the same filtered data source, API total, mock array length, or pagination total that renders the tab content. If a tab displays 2 rows, the badge must not show 8 unless the tab explicitly represents a total count across pages and the table also communicates that same total.
- Switching tabs should update the route. Direct route navigation should activate the matching tab.
- The active/default tab content must have the same vertical spacing from the tab bar as other tabs. Default spacing is 16px unless the existing project has a central tab-content spacing token. Do not let the first tab's cards/table touch the tab bar.
- Tab content should not repeat the active tab label as a redundant section/card title when the tab label already names the content. For example, a `Changelog` tab with a changelog table does not need another `Changelog` title inside the table card unless the spec provides a different, more specific card title.

## Default Detail Tab Layout

The first tab can contain the primary details and additional configured cards.

```text
Default Detail Tab
├─ Card grid
│  ├─ Key-value detail card
│  ├─ Related summary card
│  ├─ Tags card
│  ├─ Comments/text card
│  └─ Related table card
└─ Optional full-width sections
```

- Cards in the default detail tab are 50% width by default on desktop: two cards per row, then wrap.
- Cards stack to one column when the viewport is too narrow or the existing project's responsive rules require it.
- The primary detail card is a key-value card by default.
- Additional cards are generated from the spec. Do not invent extra related cards, counts, comments, or attachment panels that are not listed.
- Related table cards inside the first detail tab can be 50% or full width according to the spec. If unspecified, compact related summaries stay 50%; dense tables should span 100%.

## Key-Value Detail Card

The primary object detail card uses key-value rows.

- The left column is the field label; the right column is the rendered value.
- Key-value rows should use a clear list/table-like rhythm with horizontal dividers between rows by default, similar to NetBox-style detail lists. Avoid large whitespace-only two-column layouts when there are many fields.
- Empty or missing values display `-`.
- Technical id fields such as `deviceId`, `customerId`, or `tenantId` should not be shown directly when a display field such as `deviceName`, `customerName`, or `tenantName` is available.
- Field order follows the spec first, then existing project/detail patterns, then the original field order.
- Avoid turning the detail card into an edit form. Inline editing is generated only when explicitly requested or already standard in the project.

## Field Display Renderer

Use a shared field display renderer or reusable display components when creating multiple detail/list cells. Do not hand-code a new visual mapping for every field.

Recommended display mapping:

- `string`, `text`, `longText`: text, preserving readable wrapping where appropriate.
- `number`, `integer`, `amount`: formatted numeric text using project locale/format helpers when available.
- `percent`: progress bar or percentage display; use progress when the value represents completion/usage.
- `boolean`: boolean indicator, such as the project's icon/check/cross style. If no project style exists, use simple check/cross symbols with accessible labels.
- `status:*`: tag/badge using selected UI library or existing status tag helper.
- `enum:*`: tag or plain text depending on existing project pattern and visual density.
- `tag`, `tags`: tag list.
- `date`, `datetime`, `time`: formatted date/time.
- `email`, `phone`, `url`: text/link according to project convention.
- `image`, `file`: image/file link, thumbnail, or attachment row according to context.
- `relation:<entity>`: linked text when a target route can be resolved; otherwise plain text.

Clickable values:

- A value is clickable only when the spec marks it with a link entity, route hint, link param mapping, or an existing project convention makes that relation clickable.
- Clickable values use the selected UI library's link style or the existing project link style, normally the configured primary/theme color.
- In key-value detail cards, clickable values must align to the start/left of the value column. If a UI library button is used as a text/link button, override only the detail-card value renderer as needed so the button content is left/start aligned and content-sized.
- Do not use full-width or centered text buttons for relation/link values inside key-value detail cards. This rule is scoped to detail-card value rendering and does not apply to toolbar, modal, form, table-action, or dashboard-card buttons.
- Do not make every colored value clickable. Color and navigation intent must come from field configuration or existing project facts.

Tag and badge sizing:

- Status tags, enum badges, marker tags, and count badges are compact inline or inline-flex elements by default.
- Do not render a tag/badge as a full-width block inside a key-value row, table cell, or related summary row.
- In key-value detail cards, the tag itself must remain content-sized. Do not set `width: 100%`, `display: block`, `flex: 1`, `align-self: stretch`, or equivalent fill behavior on `n-tag`, status tags, enum tags, or count badges.
- Do not let tag/badge text clip or force the field value column to become a long pill. Use content-sized width, reasonable max-width, wrapping/ellipsis only when the value itself is long, and the selected UI library's normal tag padding.
- In key-value cards, the value area may align tags to the start, but the tag itself should stay content-sized.

## Related Summary Card

Related summary cards show a list of related object names and counts, such as Devices, Racks, and VLANs.

- Each row displays a related entity label and a count badge, using a list layout with row dividers by default. Use a two-column row layout: label left, badge/count right.
- The count badge uses the selected UI library's primary/theme color or existing count badge style. It should look like an informational count, not a red/danger badge.
- The count badge is a compact pill aligned to the row edge. It must not stretch across the value column, sit near the middle of the row, or render as a full-width input-like bar.
- Rows can be clickable when the spec provides a target tab, route, or related entity mapping.
- Clickable related summary rows must be configured with enough navigation input to build the final target: related entity/key, target route or route hint, query/param mapping from the current detail object, and the count source field/API total. Example: `orders -> /orders?customerId=:id`, where `customerId=id` maps the current detail object's `id` into the target list query.
- Counts are generated only from the spec/API/mock data; do not invent counts.

## Tags And Marker Cards

- Tags cards render tag/chip elements using the selected UI library or existing tag component.
- Tags can be clickable only when the spec provides target route/entity and query mapping. Example: tag card target `/orders`, query key `tag`, object context mapping `objectType=order`; clicking tag `Priority` navigates to `/orders?tag=Priority&objectType=order`.
- If no tags are present, render the project-standard empty text, or `No tags assigned` only when UI language is English and no project text exists.
- Marker/label/status-like cards should use the Field Display Renderer instead of custom one-off styles.

## Related Table Cards

Related tables can appear inside the default detail tab or inside related tabs.

- Related table cards in non-default tabs are 100% width by default.
- Related table cards inside the default detail tab can be 50% or 100% according to density. Dense tables should default to 100%.
- Use the same table/list component contract as CRUD list pages where possible.
- Related table/tab action areas, such as Add/Export buttons above a related table, must render as an action group with explicit spacing. Use the existing project action-group gap token when available; otherwise use an `8px` horizontal gap by default. Buttons must not touch or visually merge.
- Related table action groups should be right aligned on desktop and may wrap or collapse to an overflow/menu only when there is not enough width. Wrapped actions still keep the same gap.
- Related tables are filtered by the current detail object. The filter should be fixed and passed as component props/query params/request params, not exposed as editable business logic unless the spec asks for it.
- Related table actions such as Add/Create/Edit/Delete/Export/Attach or project-specific actions are generated only when configured in the spec or required by an existing project pattern.
- Every configured action must have an explicit response behavior. Valid behaviors include opening a page-owned modal/component, navigating to a route, calling an API, starting a download/upload, opening a confirmation dialog, or invoking an existing project action handler.
- Do not render a visible action that has no response. If the action cannot be safely wired, omit it and explain the limitation instead of leaving a dead button.
- When a configured Add/Create action targets a related entity, prefer opening that related entity's page-owned create modal/component when available, not recreating a form inline in the detail page.

## Related Create/Edit Default Values

Related create/edit components should accept default values for contextual creation.

Example: On a Device detail page, clicking Add Location may open the Location create modal with the current Device preselected.

- Pass default values through a neutral prop/argument such as `defaultValues`, `initialValues`, `context`, or the existing project equivalent.
- If a provided default field matches a create/edit form field, prefill it.
- If a provided default field does not match any form field, ignore that value without throwing or blocking the modal.
- Default values are frontend initialization hints; do not invent backend business rules from them.
- Keep this capability generic. Do not hard-code entity-specific behavior such as only Device -> Location.

## Related Tab Content Types

Supported related tab content types:

- `table`: search/filter panel plus table plus pagination. Use this when the tab has filterable related data.
- `simpleTable`: table plus pagination, no search/filter area.
- `cardGrid`: card list or gallery using responsive CSS grid.
- `keyValue`: secondary detail/metadata card.
- `timeline`: activity/journal list only when the user explicitly asks for a timeline or the existing project already uses a timeline for the same content. Changelog defaults to a table/simpleTable, not a timeline.

Rules:

- Tables in non-default tabs are 100% width.
- Card lists, galleries, and image tabs use responsive grid layout. Let cards wrap based on available width.
- Related tabs should reuse list/table panels extracted from the CRUD/list page when possible.
- The reused related list panel should include search/filter and table areas, but not the page-level header action group such as global Create/Import/Export.
- Related tab actions must be functional when configured. For example, Add/Create should open a related entity modal/component or configured route, Export should trigger the configured export flow, Delete should show the configured confirmation/destructive flow, and custom actions should call their configured handler.
- Clicking a related Add/Create action must open a real create surface when that action is rendered. A placeholder toast/message such as `Add started`, `Action started`, `Related create defaults applied`, `Contextual add opened with current object defaults`, `Opened with defaults`, or other "started/opened/defaults-applied/queued" copy is not a valid implementation.
- Clicking a related Add/Create action should pass contextual defaults when the target form supports them. The opened form should prefill matching fields from the current detail object, such as parent id/name fields, and safely ignore unmatched defaults. Applying or calculating defaults is only preparation; it is not success unless the create modal/component/route also opens in the same user action. A visible action that does nothing or only shows a placeholder message is incomplete regardless of its action type.
- Do not duplicate the whole CRUD route/view inside a tab. Extract reusable list/table panels or use existing shared data-table components.

## Engineering Structure

Detail pages must not become one-file object centers.

Preferred organization when no existing project convention exists:

```text
src/views/<Entity>DetailView.vue
src/components/pages/<entity>/<Entity>DetailHeader.vue
src/components/pages/<entity>/<Entity>DetailTabs.vue
src/components/pages/<entity>/<Entity>DetailCard.vue
src/components/pages/<entity>/<Entity>RelatedTable.vue
src/components/pages/<entity>/<Entity>Modal.vue
```

For React/Next/Svelte/vanilla projects, use the equivalent stack convention.

- Route/view files orchestrate route params, active tab, API/mock loading, and composition.
- Page-owned components own entity-specific detail cards, related cards, and modal form layout.
- Shared display primitives such as `FieldDisplay`, `KeyValueCard`, `RelatedSummaryCard`, `TagList`, or `RelatedTablePanel` can live in shared component areas when they are reused.
- Do not put shared app shell/sidebar/topbar markup in detail pages.
- Do not put related entity create/edit form markup inline in the detail page when a related page-owned modal exists or should exist.

## Completion Checks

Before claiming completion for generated detail pages:

- Open the default detail route and verify the first tab is active.
- Open a child tab route directly and verify the correct tab is active.
- Switch tabs and verify the URL updates.
- Verify configured header actions render and unconfigured actions do not.
- Verify key-value fields render with the correct display type: tags/status, percent/progress, boolean indicators, links, dates, and `-` for empty values.
- Verify id helper fields are not displayed when display fields exist.
- Verify default detail-tab cards use the intended 50% grid and related tab tables use 100% width.
- Verify the first/default tab content has normal spacing below the tab bar and does not touch it.
- Verify tab badges use theme/primary or neutral count styling, are compact, and match actual related totals.
- Verify key-value and related-summary cards use readable list rows with dividers/count badges rather than sparse unstructured blocks.
- Verify related Add/Create passes default values and safely ignores unmatched defaults when those actions are configured.
- Click every configured visible action in detail headers, detail cards, related tables, and related tabs. Do not claim completion if any visible configured action does nothing.
