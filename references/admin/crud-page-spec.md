# Admin CRUD Page Spec

Use this when the user provides a structured Markdown spec, a field/action table, or asks for a standard entry document for an admin CRUD page and its optional detail page. File names are not required to match a fixed pattern; accept any upstream frontend-spec filename as long as the structure is present (for example `*-frontend-spec.md`). Natural language requests remain supported. For a clean fill-in document to give upstream agents or backend teammates, use `references/admin/crud-page-spec-template.md`.

## Priority

1. Existing project architecture, style, UI language, and admin engineering gates still apply.
2. Explicit user instructions in the current request override this spec template.
3. Provided spec values override inferred defaults, except existing project language, framework, style system, and reusable architecture conventions.
4. Missing optional capabilities must stay absent unless normal project conventions require them.

Do not infer backend contracts, permissions, approval flows, persistence semantics, billing rules, or hidden business logic from this spec. Use frontend placeholders or mock data when needed.

## Required Interpretation Rules

- If the spec is provided, use it as the primary source for entity name, route, menu placement, fields, actions, filters, table columns, form fields, detail fields, detail tabs, related panels, interaction details, link behavior, and API integration.
- Treat the spec as a content/API contract, not as an automatic project-language override. In an existing project, adapt `UI Language`, `Page Title`, `Menu Label`, field `Label`, tab labels, action labels, card titles, empty states, validation messages, and other display copy to the existing project UI language unless the user explicitly asks to change product language.
- If a section is omitted, fall back to `references/admin/framework.md`, `references/admin/layout-guidelines.md`, `references/admin/detail-layout-guidelines.md`, and existing project conventions.
- The `Fields` table is the source of truth for generated table data columns. Every field with `Table: yes` must produce a visible data column unless the user/spec explicitly hides it or column settings user preferences hide it after interaction.
- Table column definitions, mock/API row shape, cell renderers, and column settings config must use the same field keys. A table that renders selection/actions columns but no business data columns is invalid.
- For optional features such as import, export, batch actions, clone/copy, detail page, detail tabs, related cards, row expansion, tree rows, advanced search, or clickable columns: generate the feature only when it is explicitly enabled in the spec or already mandatory in the existing project pattern. Column settings are the exception: they are enabled by default for standard CRUD/list pages and can be disabled with `Column Settings.Enabled: no`.
- Create/edit interactions default to ordinary modal dialogs, not drawers, unless the spec explicitly says drawer or the existing project uses drawers for the same interaction.
- Page-specific create/edit forms must be extracted into page-owned components. The route/view orchestrates table state, filters, selected row, open state, and callbacks.
- Reuse existing table, form, modal, status tag, pagination, toast/message, confirmation, upload, and date-picker patterns before creating new primitives.
- When `Detail Page.Enabled: yes`, apply `references/admin/detail-layout-guidelines.md` for detail route, object header, configurable header actions, tab routing, key-value detail card, related cards, related tables, card grids, and related create/edit default values.

## Fixed Default CRUD List Layout

Generate standard admin CRUD/list pages with the fixed default list layout from `references/admin/layout-guidelines.md`. This is a hard frontend contract. Backend/spec Markdown may describe fields, APIs, permissions, actions, and copy, but it must not loosen the frontend layout contract or button-style rules.

This layout is the default contract, not one possible visual reference. Override it only when the user explicitly asks for a different layout or an existing project already has a clear, unified, reusable CRUD layout that does not violate admin engineering gates.

- Page header: title on the left; page-level actions on the right. Create/Add, Import/Export, Batch Export, and template actions all use primary page-action styling and must render in one horizontal PageHeader action group at desktop widths.
- Toolbar row: visible filters on the left; table tools such as Columns on the right.
- Search first: keyword search should appear at the left of the filter group when enabled.
- Applied search conditions must render in a second row directly below the search controls and above the table status/results area. Use closable tag/chip elements, `display:flex`, left alignment, wrapping when needed, and `8px` gap between tags. This row appears only when at least one filter/search condition is active.
- Reset belongs to the filter group and should not be mixed with row actions.
- Page content background stays visible. Table/form/panel elements render white surfaces; the whole content area should not be wrapped in a white panel.
- Content fills available width with default 24px horizontal padding in new admin scaffolds.
- Page vertical scrolling belongs to the main content region, not the whole app shell. CRUD content scroll should not move the Topbar or whole Sidebar; Sidebar navigation may have its own independent scroll when menu items overflow.
- Page title has no subtitle by default. When the standard dark title treatment is readable, use `.page-title` with color `#13121A`, font size `16px`, and font weight `700`.
- `Results Count` does not create a page subtitle. Do not render text such as `4 results`, `Mock data source`, or `Manage ...` under the title by default.
- Page-level actions such as `Create/Add`, `Import`, `Export`, `Batch Export`, and template download use primary button styling. Toolbar/table-tool actions such as `Columns` use primary ghost/outline styling.
- Do not accept backend/spec-provided button variants such as primary/secondary/ghost/outline as authoritative UI styling. Button styling is frontend-owned by this CRUD layout contract.
- Table area: white table surface using the existing or selected UI library defaults, no zebra/striped rows by default, no doubled outer border, row actions on the right, local horizontal overflow when needed.
- If the table has more columns than fit the available content width, use table-local horizontal scrolling and practical column min-widths. Do not compress the column before Actions or any other data column into unreadable fragments.
- When table-local horizontal scrolling is enabled, keep the Actions column fixed/sticky on the right using the selected table component's fixed-column support or equivalent CSS.
- If the table surface/container has an outer border, the inner table must not render another outer border. For Naive UI, use `bordered=false` or the equivalent table prop/CSS inside the bordered surface.
- Pagination: bottom-right or existing project equivalent, visually connected to the table area. Avoid adding a `.pagination-row` `border-top` when the table's last row/cells already render a bottom divider, so the boundary does not look like two lines.
- Do not add a Refresh button by default.
- Do not invent another CRUD skeleton because detailed UI tokens are not yet provided. The selected UI library's visual defaults remain in effect while this skeleton stays stable.
- Existing project layout conventions win only when they are consistent, reusable, and do not violate admin engineering gates.

## Field Types

Supported `Type` examples:

- `string`, `text`, `longText`
- `number`, `integer`, `amount`, `percent`
- `boolean`
- `enum:Active,Inactive`
- `status:Active,Inactive,Pending`
- `date`, `datetime`, `time`
- `email`, `phone`, `url`
- `tag`, `tags`
- `image`, `file`
- `relation:<entity>`

If a field type is missing or ambiguous, infer conservatively. Ask only when the type affects frontend structure, such as select versus switch versus date range.

For `status`, `enum`, `tag`, `tags`, and related count displays, render compact content-sized tags/badges using the selected UI library or existing project component. Do not stretch tags/badges to full row/column width, do not clip their text, and do not turn related counts into full-width input-like bars.

## Language And Display Copy

Use the UI language policy from `SKILL.md`.

- Existing project UI language wins over backend/upstream spec labels. A Chinese backend spec used in an English admin project should generate English UI copy.
- `UI Language: Follow project` is the default and preferred value for reusable specs.
- `UI Language: Chinese` or `UI Language: English` inside a backend-generated spec is only binding when there is no existing project language or when the user explicitly says the product UI should use that language.
- Translate/adapt visible page copy to the project language: route titles, page titles, menu labels, breadcrumbs, tabs, card titles, field labels, action buttons, modal titles, confirmation copy, form validation, empty states, loading/error text, and toast messages.
- Do not translate technical identifiers: API paths, request/response keys, route params, enum raw values, IDs, object keys, storage keys, and backend error codes.
- If translation would be ambiguous for a domain term, choose the most standard frontend label for the existing UI language and keep the original API/key untouched.

## Action Rules

- `Create`, `Edit`, and `Delete` control ordinary CRUD actions.
- `Delete` should use an existing confirmation pattern or a normal confirm modal/dialog.
- `Import` should create upload/import UI only when enabled. Keep parsing/API behavior as placeholder unless specified. The import trigger is a page-level action in the PageHeader action group by default.
- `Export` should create an export button/menu only when enabled. Keep file-generation/API behavior as placeholder unless specified. The export trigger is a page-level action in the PageHeader action group by default.
- `Batch Export` is a page-level action in the PageHeader action group by default, not a toolbar filter action.
- Use the selected UI library's button defaults: page-level actions such as `Create/Add`, Import/Export, Batch Export, and template download use the primary variant. Toolbar/table-tool actions such as `Columns` use the outlined/ghost primary variant by default. In Naive UI, that maps to `n-button type="primary"` for page actions and `n-button type="primary" ghost` for `Columns`.
- A default/gray `Import`, `Export`, or `Batch Export` button is invalid in the fixed default CRUD layout unless the existing project has a consistent, reusable page-action convention that intentionally uses another primary-equivalent style.
- A default/gray/secondary `Columns` button is invalid in the fixed default CRUD layout unless the existing project's `secondary` table-tool variant is visibly the same as primary ghost/outline. When using Naive UI, `Columns` should be `n-button type="primary" ghost`.
- Page-level action buttons must share one PageHeader action group. If more actions are enabled than fit comfortably, put secondary file/batch actions behind an overflow/menu rather than positioning buttons on separate rows.
- `Batch` actions require row selection. Do not add row selection unless the spec enables selection, enables at least one batch action, or the existing project table pattern requires it.
- Row actions should use the existing action style. If many actions are enabled, use the existing overflow/dropdown pattern.
- When `Detail: yes`, the default navigation entry is the configured identity/link column, such as order number, customer name, or shipment number. Do not add a visible `Detail` row action by default unless the spec explicitly enables a detail row action or the existing project consistently uses one.

## Selection And Batch Actions

Use this for selectable tables like pages with checkbox columns.

- Generate row checkboxes only when `Selection Enabled: yes`, when at least one enabled batch action exists, or when the existing page pattern requires selection.
- `Selection Mode` can be `none`, `single`, or `multiple`.
- `Selection Key` should map to a stable row id, such as `id`, `prefix`, or another backend-provided key.
- Batch actions should operate on selected keys and use matching `API Contracts` rows, such as `Batch Export` or `Batch Delete`.
- If `Export: yes` but `Batch Export: no`, export should use the current filter/list scope, not selected rows.
- If `Batch Export: yes`, selection must be enabled and the export action should clearly use selected rows.
- Preserve selection only when the existing project pattern does so; otherwise clear selection after refresh, delete, import, or batch action success.

## Hierarchy / Tree Table

Use this for hierarchical rows such as prefix trees, organizations, categories, menus, regions, or nested resources.

- Generate hierarchy/tree UI only when `Hierarchy.Enabled: yes`, when the data shape explicitly includes parent/children fields, or when the existing similar page uses tree rows.
- `Mode` can be `tree`, `flat-with-depth`, or `grouped`.
- `ID Field`, `Parent Field`, `Children Field`, and `Depth Field` define how hierarchy is represented.
- `Indent Column` names the column where depth indentation or tree expand controls appear.
- `Depth Indicator` controls visual depth markers such as dots/lines/icons. Follow existing project style; do not invent final UI details before UI specs are provided.
- `Expand Behavior` can be `all`, `none`, `remember`, or `by max depth`.
- `Max Depth Control` and `Hide Depth Indicators Control` generate toolbar controls only when enabled.
- If data is flat but has `Parent Field` or `Depth Field`, build the display tree or indentation from those fields without inventing parent-child business rules.
- If hierarchy configuration is incomplete, render a normal table and continue with available parent/ID fields; do not block generation waiting for missing hierarchy details.

## API Contract Rules

Use API contract tables when the backend or upstream agent provides real endpoints. Section names may be `API Contracts`, `List API Contracts`, `Detail Section API Contracts`, or another clearly labeled endpoint contract table. Each enabled action should have a matching API row unless the project intentionally uses mock data or an existing request abstraction hides endpoint details.

If the spec includes concrete HTTP endpoints such as `Primary List API`, `Detail API`, action-level `API Contract`, `Data Source: GET ...`, or rows in `List API Contracts`, treat the page as real-API by default. Do not fall back to mock data only because the template's blank default says `Data Source: mock`; mock mode is valid only when the spec explicitly says mock/demo or the project already routes the same feature through mocks.

- `Action` names should match enabled actions: `List`, `Detail`, `Create`, `Update`, `Delete`, `Clone/Copy`, `Import`, `Export`, `Batch Delete`, `Batch Export`, or project-specific action names.
- `Method` should be an HTTP method or the existing project request abstraction name.
- `Endpoint` may include path params such as `/api/customers/:id`.
- `Request Source` tells the frontend where request values come from, such as `filters+pagination`, `form`, `row.id`, `selectedRowKeys`, `file`, or `none`.
- `Request Fields` lists the request payload/query keys. Use field keys from the `Fields` table where possible.
- `Response Data Path` tells the frontend where the data lives, such as `data.records`, `data.list`, `data`, or `blob`.
- `After Success` describes frontend refresh behavior, such as `refresh list`, `close modal + refresh list`, `remove row locally`, or `download file`.
- If an enabled action has no API contract, treat it as unavailable in this pass. Keep the UI action visible with safe disabled state and emit a TODO/API placeholder until the spec provides contract details.

## Clickable Table Columns

Use this for table cells that navigate to related pages, like linked tenant/site/VLAN/role cells.

- A field is clickable only when the spec marks it as `link`, `clickable`, provides a `Link Entity`, or provides a `Link Route Hint`.
- Clickable cells should use the existing or selected UI library's default link/button text styling or the existing project link style. Do not invent a new green/teal link color unless the project already uses it or the spec requests it.
- Clickable column configuration is content intent; visual treatment should follow the selected UI library or the existing project. Keep keyboard access, readable hit targets, and no layout shift.
- Upstream agents do not need to know the frontend router. Prefer semantic targets in `Link Entity`, such as `tenant`, `site`, `vlan`, `role`, `prefix`, or a table/module name.
- `Link Route Hint` is optional. It can be a route pattern, route name, action callback, or placeholder when the upstream knows it. Examples: `/tenants/:tenantId`, `tenantDetail`, `openSiteDetail`, `placeholder`.
- `Link Param Mapping` must define how route params are filled. Examples: `tenantId=tenantId`, `id=id`, `siteId=site.id`, `roleId=roleId`.
- Resolve the final target from existing frontend facts in this order: existing route names/meta, route paths, menu config, page filenames, similar link columns, then API endpoint naming. For example, `Link Entity: tenant` may resolve to an existing tenant detail/list route.
- If `Link Param Mapping` is missing but the resolved route has params, infer conservative mappings when keys clearly match (for example field `id` to `:id`); otherwise render a non-navigating value and continue without stopping.
- If no matching route/page can be found, create a safe placeholder link/action only when the existing project pattern supports placeholders; otherwise render a non-navigating value and mention that the target route was not found.
- Do not infer new detail pages or related modules from clickable columns unless the spec asks for them.

## Detail Page

Use the `Detail Page` section when the CRUD entry also needs an object detail page. The same spec should describe both list and detail content; do not require a second unrelated detail-only template.

- Generate a detail page when `Detail Page.Enabled: yes` or when route/listing conventions clearly imply it.
- Detail route patterns should be configured in the spec. The default detail route can be the list route plus `/:id/`, such as `/dcim/sites/:id/`.
- Detail tab route patterns should append a tab segment, such as `/dcim/sites/:id/contacts/`.
- The default detail tab must be accessible at the base detail route without a tab segment.
- The active tab comes from the route; do not make detail tabs local-only state.
- The detail page header object actions are configurable. Do not hard-code actions such as Bookmark, Subscribe, Clone, Edit, or Delete unless they are enabled in `Detail Header Actions`, `Actions`, or existing project conventions.
- Back navigation is a header action/pattern, not a weak pure text line above the object title.
- The resource label must appear above the object display name and use the theme primary/accent style.
- Created/updated metadata must always render as icon + value (not literal `Created` / `Updated` text labels) using project icon tokens such as `CalendarPlus`/`Clock`/`History` variants for created and updated respectively.
- The metadata row should show only icon plus timestamp value, such as `[calendar icon] 2026-06-11 10:00` and `[clock icon] 2026-06-11 10:30`; visible words like `Created`, `Created Time`, `Updated`, or `Updated Time` do not belong in the object header metadata row.
- Markup such as `<span>Created 06/11/2026, 04:34 PM</span>` or `<span>Updated 06/11/2026, 05:18 PM</span>` is invalid for the object header. Use icon-only semantics plus the value.
- When `Detail Page.Enabled: yes`, `Created Time Field` and `Updated Time Field` are required metadata inputs. If keys are omitted, infer from common aliases in payload/Fields/section API (`createdAt`, `created_at`, `createdTime`, `created_time`, `updatedAt`, `updated_at`, `updatedTime`, `updated_time`) and still render both metadata rows.
- Header destructive actions use danger/error styling. Other object actions use the selected UI library/project button style.
- Apply the object header, tab, detail-card, related-table, card-grid, and completion-check rules from `references/admin/detail-layout-guidelines.md`.

## Detail Fields

Use `Detail Fields` to control the first/default detail tab's key-value object card.

- `Detail Fields` can reference keys from `Fields` or define display-only derived fields.
- If `Detail Fields` is omitted but `Detail Page.Enabled: yes`, generate a conservative key-value detail card from non-hidden, human-readable fields in `Fields`.
- When `Detail Page.Enabled: yes`, include both created and updated metadata fields in header metadata. If not explicitly provided, infer them from common aliases and use `-` placeholders when unavailable.
- Key-value detail cards use list rows with dividers by default, not sparse label/value blocks without row rhythm.
- Technical ids should be hidden when a display label/name field exists. For example, do not display `deviceId` if `deviceName` can represent the same relation.
- `Display Type` controls value rendering. Examples: `text`, `link`, `tag`, `tags`, `progress`, `boolean`, `datetime`, `amount`, `file`, `image`.
- Empty values render `-`.
- Link rendering uses `Link Entity`, `Link Route Hint`, and `Link Param Mapping`, with the same route-resolution rules as clickable table columns.
- In key-value detail cards, link values are left/start aligned and content-sized. If rendered via a text button, the button must not center the text across the value column.
- In key-value detail cards, `tag`, `status`, and `enum` renderers are content-sized inline/inline-flex badges. They must not stretch to fill the value column.
- If the display type is ambiguous, use the field type mapping from `references/admin/detail-layout-guidelines.md` and apply conservative defaults; only pause generation when an unknown choice would change page structure.

## Detail Cards

Use `Detail Cards` to configure cards inside the first/default detail tab.

- The primary detail card defaults to `keyValue`.
- Cards default to 50% width on desktop, two per row, then wrap.
- Dense table cards should be configured as `Width: 100%`.
- Supported card types include `keyValue`, `relatedSummary`, `tags`, `text`, `table`, `simpleTable`, `imageList`, and `custom`.
- Generate only configured cards. Do not invent Related Objects, Tags, Comments, Attachments, or other panels unless the spec includes them or the existing project pattern requires them.
- Related summary counts come from configured fields/API/mock data; do not invent counts.
- Related summary cards use a list layout with label rows and theme-colored count badges by default.
- Related summary count badges are compact row-end pills. They must not stretch across the value column.
- Tag cards use selected UI library tags or the existing tag component.
- Tags are clickable only when `Tag Navigation` provides a target route/entity and query mapping. If that input is missing, render non-navigating tags.
- Table cards follow related table rules below.

## Detail Section API Contracts

Each detail header, detail card, related card, and detail tab can be backed by a separate API. Do not assume that one `Detail` endpoint provides every detail-region payload unless the spec or existing backend contract says so.

Use a `Detail Section API Contracts` table when detail content is loaded independently.

| Surface Key | Surface Type | Method | Endpoint | Request Source | Request Mapping | Response Data Path | Total/Count Path | Loading/Error Scope | Refresh Triggers | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header | GET | /api/entities/:id | route.id | id=id | data |  | header only | route id change | Object identity data |
| main | card | GET | /api/entities/:id/detail | route.id | id=id | data |  | card only | route id change, update success | Key-value card |
| relatedSummary | card | GET | /api/entities/:id/related-summary | route.id | id=id | data |  | card only | route id change, related mutation | Related count rows |
| tags | card | GET | /api/entities/:id/tags | route.id | id=id | data.records | data.total | card only | route id change, tag mutation | Tags card |
| related | tab | GET | /api/related | route.id+tab filters | entityId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change | Related tab table |

- `Surface Key` must match a configured `Detail Cards.Key`, `Detail Tabs.Key`, or reserved surface such as `header`.
- `Surface Type` examples: `header`, `card`, `tab`, `cardAction`, `tabAction`.
- `Request Source` examples: `route.id`, `route.params`, `current detail object`, `tab filters`, `pagination`, `action form`, `selected row`.
- `Request Mapping` defines how frontend values fill path params, query params, or request body fields. Examples: `id=id`, `customerId=id`, `objectType=customer,objectId=id,page=page,pageSize=pageSize`.
- `Loading/Error Scope` controls which region shows loading/error state. A tab API failure should not blank the whole detail page unless the whole object is unavailable.
- `Total/Count Path` should be supplied when the surface renders tab badges, related summary counts, pagination totals, or count badges.

## Related Summary Navigation

Use this table when a `relatedSummary` card renders marker/count rows that should navigate to filtered list pages or target tabs.

| Key | Label | Count Source | Target Entity | Target Route Hint | Target Type | Param/Query Mapping | Preserve Current Filters | Empty Count Clickable | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orders | Orders | ordersTotal | order | /orders | list | customerId=id | no | yes | Click to order list filtered by current customer |
| attachments | Attachments | attachmentsTotal | attachment | /attachments | list | objectType=customer,objectId=id | no | yes | Click to files filtered by current object |

- `Count Source` can be a field in the header/card response, a `Detail Section API Contracts.Total/Count Path`, or a mock data field.
- `Target Type` examples: `list`, `detailTab`, `routeName`, `external`, `action`.
- `Param/Query Mapping` is required for list/detail-tab navigation. It maps current detail object fields or literal values into target params/query. Literal values may be written directly, such as `objectType=customer`; object fields use field keys, such as `customerId=id`.
- If the target route cannot be resolved and the project has no placeholder-route convention, render a non-clickable row and report the missing target.

## Tag Navigation

Use this table when a tags/markers card should navigate on tag click.

| Card Key | Tag Source | Target Entity | Target Route Hint | Tag Query Key | Additional Query Mapping | Empty State | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tags | tags | order | /orders | tag | objectType=order,objectId=id | No tags assigned | Clicking `Priority` goes to `/orders?tag=Priority&objectType=order&objectId=:id` |

- `Tag Source` identifies the array or API response field containing tag values.
- `Tag Query Key` defines where the clicked tag value is placed in the target query.
- `Additional Query Mapping` is optional but required when the target list needs object context, type discrimination, tenant scope, or another fixed filter.
- If `Tag Navigation` is omitted, tags render as display-only markers.

## Detail Tabs

Use `Detail Tabs` to configure non-default detail tabs.

- The first/default detail tab is implied by the detail page. Additional rows define related tabs.
- Each tab needs a route segment, such as `contacts`, `images`, `locations`, or `changelog`.
- Supported tab content types:
  - `table`: search/filter panel plus table plus pagination.
  - `simpleTable`: table plus pagination, without search/filter controls.
  - `cardGrid`: responsive card/gallery grid.
  - `keyValue`: secondary metadata/details.
  - `timeline`: journal/activity list only when explicitly configured by the user or already used by the existing project. Changelog defaults to a table/simpleTable.
- Tables in non-default tabs are 100% width.
- Card-grid tabs use responsive CSS grid and wrap automatically based on available width.
- Related tab data is filtered by the current detail object. The fixed filter should come from `Fixed Filter Mapping` or the related API request fields.
- Related tabs should reuse the extracted list/table panel for that related entity when possible. The reusable panel includes search/filter and table areas, not the page-level header action group.
- Each tab may have its own API contract in `Detail Section API Contracts`; prefer tab-local loading/error states when tabs load independently.
- Related tab/table action groups, such as Add/Export above a tab table, must use explicit horizontal spacing. Use the existing project gap token when available; otherwise default to `8px`. Adjacent buttons must never touch.
- Tab badges are informational counts. Use theme/primary or existing neutral count styling, not red/danger styling unless the tab represents errors/alerts. Badge values must match related data totals.
- Tab badge counts must come from the same filtered source that renders the tab content, such as API total, pagination total, or filtered mock array length. Do not show a badge count that conflicts with the visible tab data.
- Tab content spacing from the tab bar defaults to 16px for every tab, including the first/default detail tab, unless the existing project has a central spacing token.
- Do not repeat the active tab label as a redundant title inside the tab content. Add an inner title only when it is more specific than the tab label or explicitly configured.

## Related Tables And Action Defaults

Use related table configuration when the detail page includes related lists or related tab tables.

- Related tables are scoped to the current detail object through fixed filters, route params, or API params.
- Add/Create/Edit/Delete/Export/Attach or project-specific actions in related tables are generated only when configured.
- Related table actions render in a right-aligned action group with explicit gap, not as touching adjacent buttons.
- Every configured visible action must have an explicit response behavior. Valid behaviors include opening a page-owned modal/component, navigating to a route, calling an API, starting a download/upload, opening a confirmation dialog, or invoking an existing project action handler.
- Do not render a visible action that has no response. If the action cannot be safely wired, omit it and report why it cannot be generated instead of leaving a dead button.
- A related Add/Create action should open the related entity's page-owned create modal/component when available, not duplicate the form inline in the detail page.
- A related Add/Create action that only shows a placeholder message is invalid. Render the action only when it can open a real modal/component/route or invoke an existing project create flow. Toast-only copy such as `Add started`, `Action started`, `Related create defaults applied`, `Contextual add opened with current object defaults`, `Opened with defaults`, or similar "started/opened/defaults-applied/queued" messaging still counts as a placeholder-only action.
- Related create/edit components should accept default values from detail context through a neutral API such as `defaultValues`, `initialValues`, or the existing project equivalent.
- If a default value key matches a form field, prefill it. If it does not match, ignore it without error.
- This default-value injection is generic. Do not hard-code behavior for one entity pair.
- The click handler for a related Add/Create action must both set/push the contextual default values and open the target create surface. Do not stop after writing default values to state, showing a toast, or logging the intended defaults.

## Search And Filters

Use the `Search / Filters` table for the search area. The `Fields.Filter` column is a shorthand; this table is the source of truth when both exist.

- Generate a search/filter control only when it appears in `Search / Filters`, `Fields.Filter`, or an existing page pattern requires it.
- `Query Key` should map to the list API query parameter.
- `Source Field` should reference a field key when possible.
- `Control` examples: `keyword`, `input`, `select`, `multiSelect`, `dateRange`, `numberRange`, `switch`, `treeSelect`, `cascader`.
- `Options Source` examples: `static`, `api:<action or endpoint>`, `field enum`, `project dictionary`, `mock`.
- `Default` defines initial value; leave blank for none.
- `Layout` can be `basic`, `advanced`, or an existing project filter-group name.
- Default page shows only one row of common search/filter controls.
- When any search/filter control exists, render a Reset filter action by default. Omit Reset only when the spec or existing project explicitly disables reset behavior.
- The visible filter count is responsive, not fixed. At common desktop widths such as 1366px and 1400px, the visible search/filter controls, `Reset`, and advanced trigger must remain on one line. Prefer keyword search plus one or two high-frequency compact filters; move extra filters into the advanced filter modal/dialog.
- If there are more filters than fit cleanly in one row, keep extra filters in an advanced filter modal/dialog by default.
- The advanced filter trigger should be an icon + text button placed near `Reset`, visually similar in weight to `Reset`. Render it whenever there are hidden/advanced filters, more filters than the visible first-row capacity, or `Layout: advanced` rows in `Search / Filters`.
- The advanced filter modal/dialog is small by default and renders one condition per row.
- Advanced filters apply only after the user confirms the modal/dialog.
- All active filters/search conditions, including conditions applied from route query parameters, should display as closable tags in the applied-filter row below the search controls. Closing a tag clears that exact condition, updates route query when the condition came from URL params, resets pagination as needed, and refreshes/reloads the list through the same list API/filter flow.
- CRUD list routes must support filter query parameters because detail pages and related cards often navigate to lists with prefilled filters, such as `/orders?customerId=:id` or `/shipments?tag=Priority&objectType=shipment`. These query parameters should automatically apply search/filter state and appear in the applied-filter tags row on first render and browser refresh.
- Query params used only for pagination or sorting, such as `page`, `pageSize`, `sort`, `order`, `sortBy`, and `sortOrder`, do not need to appear as applied-filter tags unless the project explicitly treats them as visible filters.
- Do not add saved filters unless the spec enables them or the existing project already has that pattern.

## Pagination And Sorting

Use this for list API pagination and sort behavior.

- Generate pagination when `Pagination.Enabled: yes`, when `Page Structure.Pagination: yes`, or when the existing list page pattern requires it.
- `Page Query Key` and `Page Size Query Key` should match backend list API query params.
- `Total Data Path` should match the list API response.
- Do not generate column sorting by default.
- Generate sortable columns only when `Sort Enabled: yes` plus sortable fields/default sort are provided, when the user explicitly requests sorting, when the API contract includes sort fields, or when an existing project pattern clearly requires sorting for the same kind of table.
- Do not infer sorting merely because a field appears in the table. Do not invent server-side sort params if the backend does not provide them. Use client-side sort only when the existing project pattern supports it or the spec says so.

## Options / Dictionaries

Use this for select, multi-select, tag, status, relation, tree-select, and cascader options.

- Prefer explicit options or option APIs from the spec over inferred mock options.
- `Source` examples: `static`, `api`, `field enum`, `project dictionary`, `mock`.
- `Endpoint` is optional for static or enum-backed options.
- `Label Field` and `Value Field` map API response items to UI options.
- Reuse existing dictionary/enum helpers if the project has them.
- Do not create new dictionary management pages or business taxonomies from option data alone.

## Validation

Use this for frontend form validation display. It does not define backend persistence or business rules.

- Always support `Required` from the `Fields` table.
- Use `Validation` rows for frontend constraints such as min/max length, numeric ranges, pattern, email/url format, or custom messages.
- If validation is omitted, only apply obvious required/type validation and existing project form defaults.
- Do not invent complex business validation; use safe baseline constraints and placeholders when unclear.
- For fields with `Type: json` and a form control such as `textarea`, the spec should include either `validJson` when the frontend must enforce JSON syntax, or `rawText` when the value is intentionally submitted as plain text. Do not leave JSON field behavior ambiguous.
- JSON validation does not define request transport. Editable JSON fields must also declare request transport as `jsonString`, `jsonObject`, or `rawText` in the `Fields` notes, validation row, field transport section, or API contract notes.
- For `jsonString`, validate with `JSON.parse` for `validJson`, then submit a string value. Do not convert it to an object in the request body. A request sample such as `"extra": "{\"firmware\":\"1.0.0\"}"` means `jsonString`.
- For `jsonObject`, validate with `JSON.parse`, then submit the parsed object. A request sample such as `"extra": { "firmware": "1.0.0" }` means `jsonObject`.

## Column Settings

Use this for table column show/hide, ordering, fixed columns, width, or density preferences.

- Column settings are enabled by default for standard admin CRUD/list pages.
- Generate the feature unless `Column Settings.Enabled: no`, the spec explicitly disables it, or messy-project triage says adding shared table preference code is unsafe.
- Reuse existing table preference components, table-library features, stores, or persistence helpers first.
- If no existing capability exists, create a lightweight component/helper compatible with the current stack.
- Column settings options must be generated from the same table data column config that renders the table. Do not maintain a separate unbound list of column names.
- If `Configurable Columns: table data columns`, resolve it to all `Fields` rows with `Table: yes`, excluding selection/actions and hidden technical fields. If `Configurable Columns` lists explicit keys, verify those keys exist in `Fields` and render in the table.
- Column settings UI should be a compact trigger such as `Columns`, an icon button, or the existing project control. The list of configurable column names must appear only inside a popover, dropdown, modal, drawer, or existing column-settings surface after the user opens it.
- Do not render all configurable column labels as plain static text in the table toolbar, table header area, or empty space above the table. That is a failed column-settings UI, not a valid implementation.
- Do not render a popover/dropdown that only shows plain text labels, or plain text labels plus `Reset columns`. The surface must include real checkbox/switch controls or the existing equivalent.
- Do not include a `Reset columns` button by default. Column settings are controlled by direct checkbox/switch selection.
- Each configurable column control must reflect current visibility and update the actual rendered table columns. Hiding a column must remove it from the table view; showing it must restore it.
- On first initialization, every configurable table data column must be checked and visible by default. Do not leave a configured column unchecked, such as `Updated At`, unless the spec explicitly marks it hidden by default.
- For spec-driven pages, every `Fields.Table: yes` data field must be included in the fresh visible column set. Hiding table fields such as `categoryId`, `typeId`, or audit columns by default is invalid unless the spec explicitly sets hidden-by-default behavior.
- Persist local preferences only after the user changes selection. Stored preferences should restore the user's checked/unchecked state; fresh state should show all configurable columns.
- If `Allow Reorder: yes`, use the existing reorder pattern when available. If no safe reorder control exists, keep show/hide working and leave reorder as follow-project instead of rendering a non-functional ordered list.
- If no reusable column settings component exists, create one in the shared component/helper area and wire the page to it. Do not implement a page-local static list of column names.
- The closed state should show only the trigger and, optionally, a concise count or changed-state indicator such as `Columns` or `Columns (6/9)`.
- Persist locally by default, such as with `localStorage`, unless the spec or project provides a server-side user preference API.
- Configurable columns should usually include business data columns and exclude selection/action columns unless the spec says otherwise.
- Do not build saved views, server preferences, or multi-user preference systems unless explicitly specified.
- Completion check: verify the rendered table has the expected business data headers and cell values from the `Fields` config, open the column settings trigger, verify all configurable columns are listed and checked on first load, toggle one non-required data column, verify the table updates, reload if persistence is enabled, and confirm the user's selection is restored.

## Standard Template

Copy this template into a request when a stable admin CRUD generation is needed. Delete sections that are not needed; omitted optional features should not be generated.

```md
# Admin CRUD Page Spec

## Basic
- Entity: Customer
- Entity Key: customer
- Page Title: Customer Management
- Route: /customers
- Menu Label: Customers
- Menu Group: Business
- UI Language: Follow project

## Page Structure
- Page Header: yes
- Toolbar: yes
- Filter Area: yes
- Table: yes
- Pagination: yes
- Empty State: yes
- Loading State: yes
- Error State: yes
- Results Count: table/status area only, not page subtitle
- Layout Preset: fixed default admin CRUD list
- Header Primary Action Placement: top right
- Header Action Group: single horizontal PageHeader action group on desktop
- Toolbar Layout: filters left, tools right
- Page Content Surface: page background, no full white wrapper
- Content Padding X: 24px
- Page Subtitle: no
- Default Primary Color: #2F63F6 when this is an empty admin project and no brand color is provided
- Table Container: selected UI library default table/form surface
- Zebra Rows: no
- Outer Border: single table surface border only; inner table outer border disabled
- Table Overflow: local horizontal scroll inside table container when columns exceed available width
- Column Width Strategy: use practical widths/min-widths; do not squeeze data/action columns into unreadable fragments
- Actions Column: fixed/sticky right when horizontal table scrolling is enabled
- Field Source: Fields rows with Table yes drive table columns, row data, renderers, and column settings

## Fields
| Key | Label | Type | Table | Filter | Form | Required | Table Render | Link Entity | Link Route Hint | Link Param Mapping | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| id | ID | string | yes | no | hidden | yes | text |  |  |  |  |
| name | Customer Name | string | yes | search | input | yes | link | customer |  | id=id | Click to detail if route exists |
| status | Status | status:Active,Inactive | yes | select | select | yes | tag |  |  |  |  |
| owner | Owner | string | yes | search | input | no | text |  |  |  |  |
| createdAt | Created At | datetime | yes | dateRange | disabled | no | datetime |  |  |  |  |
| remark | Remark | longText | no | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | name,owner |  |  | basic | Search customer name or owner |
| status | Status | select | status | status | field enum |  | basic |  |
| createdAt | Created At | dateRange | createdAtRange | createdAt |  |  | advanced |  |

## Pagination / Sorting
- Pagination Enabled: yes
- Page Query Key: page
- Page Size Query Key: pageSize
- Default Page Size: 20
- Page Size Options: 10,20,50,100
- Total Data Path: data.total
- Sort Enabled: no
- Sort Query Key: sort
- Order Query Key: order
- Default Sort: createdAt desc
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| status | field enum |  | label | value | Active,Inactive |  |
| owner | api | /api/users/options | name | id |  |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| name | yes | 2 | 50 |  | Customer name is required |
| status | yes |  |  |  | Status is required |
| remark | no |  | 500 |  | Remark must be 500 characters or less |

## Actions
- Create: yes
- Edit: yes
- Delete: yes
- Detail: no
- Clone/Copy: no
- Import: no
- Export: no
- Batch Delete: no
- Batch Export: no
- Refresh: no
- Page-Level Actions: Create,Import,Export,Batch Export
- Toolbar Actions: Columns
- Configured Action Behavior: every enabled visible action must define or reuse a response behavior such as modal, route, API, download/upload, confirm, or existing handler; omit actions that cannot respond

## Detail Page
- Enabled: no
- Detail Route: /customers/:id/
- Default Tab: detail
- Default Tab Label: Customer
- Tab Route Pattern: /customers/:id/:tab/
- ID Param: id
- Display Name Field: name
- Resource Label: Customers
- Created Time Field: createdAt
- Updated Time Field: updatedAt
- Header Layout: resource label, display name, created/updated metadata, configurable actions
- Back Action: header right secondary/ghost button
- Metadata Display: icon + value, no Created/Updated text labels
- Tabs Source: Detail Tabs
- Default Detail Card Layout: 50% cards, two per row, wrap
- Detail Card Display: list rows with dividers
- Related Summary Display: list rows with theme count badges
- Related Summary Badge Alignment: row-end/right aligned compact badge
- Other Tab Table Width: 100%
- Other Tab Card List Layout: responsive grid
- Tab Content Gap: 16px for every tab, including the default detail tab
- Tab Inner Title: do not repeat the tab label as an inner title unless explicitly configured
- Tab Badge Count Source: same filtered data source/API total/mock length as the rendered tab content

## Detail Header Actions
| Key | Label | Type | Enabled | Behavior | Endpoint/Route | Confirm | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| edit | Edit | edit | yes | modal or route |  | no | Reuse edit modal/page pattern |
| delete | Delete | delete | yes | confirm + API or existing handler |  | yes | Use existing delete confirm |

## Detail Fields
| Key | Label | Source Field | Display Type | Link Entity | Link Route Hint | Link Param Mapping | Empty Display | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| name | Customer Name | name | text |  |  |  | - |  |
| status | Status | status | tag |  |  |  | - |  |
| owner | Owner | owner | text |  |  |  | - |  |
| createdAt | Created At | createdAt | datetime |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main | Customer | keyValue | detail | 50% | Detail Fields |  | Primary detail card |
| tags | Tags | tags | detail | 50% | tags |  | Delete if not needed |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail | Customer |  | keyValue |  |  | customer |  |  |  | 50% cards | no | Default tab |
| contacts | Contacts | contacts | table | data.total | same filtered data total as tab content | contact | ContactListPanel | customerId=id | Add | 100% | no | Optional related tab |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
| contact | contacts tab add | customerId=id,customerName=name | customerId,customerName | ignore |

## Selection / Batch Actions
- Selection Enabled: no
- Selection Mode: multiple
- Selection Key: id
- Select Children With Parent: no
- Preserve Selection On Refresh: no
- Batch Actions:

## Column Settings
- Enabled: yes
- Component: follow project or ColumnSettings
- Persistence: localStorage
- Storage Key:
- Configurable Columns: table data columns
- Exclude Columns: selection,actions
- Control Type: checkbox list inside popover/dropdown/modal
- Apply Mode: immediate
- Reset Button: no
- Initial Checked: all configurable columns
- Allow Reorder: yes
- Allow Fixed Columns: follow project
- Allow Resize: follow project

## Hierarchy / Tree Table
- Enabled: no
- Mode:
- ID Field:
- Parent Field:
- Children Field:
- Depth Field:
- Indent Column:
- Depth Indicator:
- Expand Behavior:
- Max Depth Control: no
- Hide Depth Indicators Control: no

## Interaction
- Create/Edit Surface: modal
- Modal Size: md
- Create/Edit Modal Width: bounded desktop modal, default about 520px for lightweight forms and about 720px for larger forms
- Modal Width Verification: verify actual rendered content width after opening; account for UI-library portal/teleport/append-to-body behavior
- Delete Confirm: yes
- Row Selection: only if batch action is enabled
- Search Area: use Search / Filters
- Applied Filter Tags: show all active local and route-query search conditions below the filter controls as closable tags; flex row, left aligned, 8px gap; closing clears the condition and refreshes list
- Route Query Filters: yes; list pages automatically apply route query params as filters when opened from detail pages/related cards
- Advanced Search: auto; required when hidden/advanced filters exist
- Advanced Search Display: icon text trigger opens small modal, one condition per row, apply on confirm
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: use Fields.Link Entity and Fields.Link Route Hint
- Detail Row Action: no by default; use configured identity/link column for detail navigation
- Success Feedback: follow project
- Error Feedback: follow project

## Import
- Enabled: no
- File Types:
- Template Download: no
- Validation Display:

## Export
- Enabled: no
- Scope:
- File Name:
- Export Columns:

## Data And API
- Data Source: mock
- Request Client: follow project
- ID Field: id
- List Data Path: data.records
- Total Data Path: data.total
- Error Message Path:

## API Contracts
| Action | Method | Endpoint | Request Source | Request Fields | Response Data Path | After Success | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| List | GET | /api/customers | filters+pagination | keyword,status,page,pageSize | data.records | render table | total from data.total |
| Detail | GET | /api/customers/:id | row.id | id | data | open detail | optional; only if Detail is enabled |
| Create | POST | /api/customers | form | name,status,owner,remark | data | close modal + refresh list |  |
| Update | PUT | /api/customers/:id | form+currentRow.id | id,name,status,owner,remark | data | close modal + refresh list |  |
| Delete | DELETE | /api/customers/:id | row.id | id | data | refresh list | requires confirm |
| Clone/Copy | POST | /api/customers/:id/clone | row.id | id | data | refresh list | only if enabled |
| Import | POST | /api/customers/import | file | file | data | refresh list | only if enabled |
| Export | GET | /api/customers/export | filters | keyword,status | blob | download file | only if enabled |
| Batch Delete | DELETE | /api/customers/batch | selectedRowKeys | ids | data | refresh list | only if enabled |
| Batch Export | POST | /api/customers/export | selectedRowKeys | ids | blob | download file | only if enabled |

## Notes
- Do not add business rules that are not listed here.
- Follow existing project layout, style, UI language, route, state, and component conventions.
- Do not provide frontend visual variants for buttons, badges, or actions, such as primary, ghost, outline, secondary, or danger. Provide action/tool intent and behavior only; frontend styling is owned by the frontend skill and project design system.
```
