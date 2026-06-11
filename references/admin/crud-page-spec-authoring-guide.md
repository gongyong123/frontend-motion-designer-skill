# Admin CRUD Page Spec Authoring Guide

> This guide is for backend engineers or upstream agents that need to produce a filled CRUD page sample Markdown for the frontend agent.
>
> Use `references/admin/crud-page-spec-template.md` as the fill-in template. This guide explains how to fill it accurately.

## Purpose

The frontend agent can generate a standard admin CRUD list page and optional detail page from one filled Markdown spec.

The recommended workflow is:

1. Backend or upstream agent reads this guide.
2. Backend or upstream agent copies `crud-page-spec-template.md`.
3. Backend or upstream agent fills the copied file with real entity, field, action, API, and relation information.
4. Frontend agent reads the filled sample file and generates the page.

Natural language requests are still supported, but a filled spec gives better accuracy for fields, actions, links, API wiring, related tabs, and detail pages.

## File Roles

- `crud-page-spec-template.md`: the blank template to copy and fill.
- `crud-page-spec.md`: frontend interpretation rules used by the skill.
- `crud-page-spec-authoring-guide.md`: this guide, written for backend/upstream authors.
- `crud-page-spec-sample*.md`: examples that show what a filled spec looks like.

## Authoring Principles

- Fill only what the frontend should generate.
- Do not invent business behavior that is not backed by requirements or APIs.
- Prefer semantic frontend intent over implementation details the backend cannot know.
- Use stable field keys that match API payloads where possible.
- Mark optional features only when they should appear in the UI.
- If a target frontend route is unknown, provide `Link Entity` and param mapping; the frontend agent can resolve the actual route from the existing app.
- If an enabled visible action cannot be backed by a real modal, route, API, download/upload flow, confirmation, or existing handler, either disable the action or provide the missing behavior/API.

## Minimum Required Sections

For a useful list-only CRUD sample, fill:

- `Basic`
- `Fields`
- `Search / Filters`
- `Actions`
- `Pagination / Sorting`
- `Data And API`
- `API Contracts`

For CRUD plus detail page, also fill:

- `Detail Page`
- `Detail Header Actions`
- `Detail Fields`
- `Detail Cards`
- `Detail Section API Contracts`
- `Detail Tabs` when related tab pages are needed
- `Related Create Defaults` when a related tab has Add/Create
- `Related Summary Navigation` when a related-count card should navigate

## Configuration Dictionary

This section explains the non-table key/value settings in `crud-page-spec-template.md`. For table sections such as `Fields` and `API Contracts`, see the dedicated explanations below.

### Basic Settings

| Setting | Meaning | Who fills it | Typical value |
| --- | --- | --- | --- |
| `Entity` | Singular business object name. | Backend/upstream | `Order`, `Customer`, `Shipment` |
| `Entity Key` | Stable code-friendly entity key. | Backend/upstream | `order`, `customer`, `shipment` |
| `Page Title` | List page title. | Backend/upstream/product | `Order Management` |
| `Route` | List page route. | Backend/upstream if known; frontend can adjust to project router. | `/orders` |
| `Menu Label` | Sidebar/menu text. | Backend/upstream/product | `Orders` |
| `Menu Group` | Sidebar grouping. | Backend/upstream/product | `Operations` |
| `UI Language` | Target UI copy language. | Usually `Follow project`; do not derive this from backend/source label language. Set a concrete language only for empty projects or product-level language requirements. It must not override an existing app's language by accident. | `Follow project`, `English`, `Chinese` |

### Page Structure Settings

These describe the expected CRUD list layout. Backend/upstream usually keeps the defaults unless the product explicitly requires otherwise.

| Setting | Meaning | Default guidance |
| --- | --- | --- |
| `Page Header` | Whether the page has a top title/action row. | `yes` for CRUD pages. |
| `Toolbar` | Whether the page has a filter/tool row. | `yes` when filters or table tools exist. |
| `Filter Area` | Whether search/filter controls are present. | `yes` when `Search / Filters` has rows. |
| `Table` | Whether the list table is generated. | `yes` for standard CRUD/list pages. |
| `Pagination` | Whether pagination appears. | `yes` unless data is known to be tiny/static. |
| `Empty State` | Whether no-data UI is needed. | `yes`. |
| `Loading State` | Whether loading UI is needed. | `yes` for API or async mock data. |
| `Error State` | Whether failed-request UI is needed. | `yes` for API pages. |
| `Results Count` | Where to show total/result count. | Use table/status area; never page subtitle by default. |
| `Layout Preset` | Which frontend layout contract to use. | Keep `fixed default admin CRUD list`. |
| `Header Primary Action Placement` | Where page-level actions appear. | `top right`. |
| `Header Action Group` | How header actions are grouped. | `single horizontal PageHeader action group on desktop`. |
| `Toolbar Layout` | Search/filter and table-tool placement. | `filters left, tools right`. |
| `Page Content Surface` | Whether the content area itself is a white card. | Use page background; only table/form surfaces are white. |
| `Content Padding X` | Default horizontal page padding. | `24px` for new admin scaffolds. Existing projects follow their style. |
| `Page Subtitle` | Whether to render a subtitle under the title. | `no` by default. |
| `Default Primary Color` | Empty-admin fallback brand color. | `#2F63F6` only when no brand color is provided. |
| `Table Container` | Visual surface for table region. | Follow selected UI library/project table surface. |
| `Zebra Rows` | Whether striped rows are used. | `no` by default. |
| `Outer Border` | Border policy for table surface/table. | Single visible boundary; avoid double outer borders. |
| `Table Overflow` | How wide tables behave. | Local horizontal scroll inside table container. |
| `Column Width Strategy` | How to size dense columns. | Use practical widths/min-widths; do not squeeze content. |
| `Actions Column` | Row action column behavior. | Fixed/sticky right when horizontal table scroll exists. |
| `Field Source` | Where table columns come from. | `Fields` rows with `Table: yes`. |

### Route Query Filters Settings

| Setting | Meaning | Default guidance |
| --- | --- | --- |
| `Enabled` | Whether URL query params can initialize filters. | `yes` for admin lists, especially when detail pages link back to filtered lists. |
| `Apply On Page Load` | Whether query filters apply on browser refresh/direct open. | `yes`. |
| `Query Param Source` | Which query keys are treated as filters. | Use `Search / Filters.Query Key` plus related navigation params. |
| `Applied Filter Tags` | Whether active conditions are visible as closable tags. | `yes` when any active condition exists. |
| `Applied Filter Tags Layout` | Layout of the active filter tag row. | Flex row, left aligned, gap `8px`, wrap. |
| `Close Tag Behavior` | What happens when a tag is closed. | Clear exact condition, update route query if needed, reset page, refresh list. |
| `Exclude Query Keys From Tags` | Technical query keys not shown as filter tags. | `page,pageSize,sort,order,sortBy,sortOrder`. |

### Pagination / Sorting Settings

| Setting | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Pagination Enabled` | Whether list is paginated. | Usually `yes`. |
| `Page Query Key` | Query key sent for page index. | Match backend API, e.g. `page`. |
| `Page Size Query Key` | Query key sent for page size. | Match backend API, e.g. `pageSize`. |
| `Default Page Size` | Initial page size. | Match product/API default, commonly `20`. |
| `Page Size Options` | Selectable page sizes. | `10,20,50,100` unless project differs. |
| `Total Data Path` | Response path for total count. | Example: `data.total`. |
| `Sort Enabled` | Whether sorting UI/API is generated. | `no` unless API/user explicitly supports sorting. |
| `Sort Query Key` | Query key for sort field. | Example: `sort`, `sortBy`. |
| `Order Query Key` | Query key for sort direction. | Example: `order`, `sortOrder`. |
| `Default Sort` | Initial sort field/order. | Leave blank unless backend/product requires it. |
| `Client Sort Fallback` | Whether frontend sorts locally if API does not. | `follow project`; avoid inventing local sort for API data. |

### Column Settings

| Setting | Meaning | Default guidance |
| --- | --- | --- |
| `Enabled` | Whether the table has column visibility settings. | `yes` for standard CRUD/list pages. |
| `Component` | Which component/pattern to use. | `follow project or ColumnSettings`. |
| `Persistence` | Where column preferences are stored. | `localStorage` unless project has user preference API. |
| `Storage Key` | Storage key for local preferences. | Fill if known; frontend can derive from route/entity. |
| `Configurable Columns` | Which columns users can toggle. | Table data columns. |
| `Exclude Columns` | Columns never toggled. | `selection,actions`. |
| `Column Source` | Source of column settings list. | Same table column config derived from `Fields`. |
| `Control Type` | UI used for selecting columns. | Checkbox/switch list inside popover/dropdown/modal. |
| `Apply Mode` | When visibility changes take effect. | `immediate`. |
| `Reset Button` | Whether column settings include reset. | `no` by default. This is column reset, not filter reset. |
| `Initial Checked` | Initial visibility. | All configurable columns checked unless explicitly hidden. |
| `Allow Reorder` | Whether users can reorder columns. | `yes` if project supports it; otherwise frontend may ignore. |
| `Allow Fixed Columns` | Whether fixed-column UI is exposed. | `follow project`. |
| `Allow Resize` | Whether column resize UI is exposed. | `follow project`. |

### Hierarchy / Tree Table

| Setting | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Enabled` | Whether rows are hierarchical. | `yes` only for tree-like data. |
| `Mode` | Tree representation. | `tree`, `flat-with-depth`, or `grouped`. |
| `ID Field` | Unique row key. | API field such as `id` or `code`. |
| `Parent Field` | Parent id field for flat trees. | Example: `parentId`. |
| `Children Field` | Children array field for nested data. | Example: `children`. |
| `Depth Field` | Numeric depth field if API provides one. | Example: `depth`. |
| `Indent Column` | Column where tree indentation appears. | Usually identity column. |
| `Depth Indicator` | Visual depth markers. | `dots`, `lines`, `none`, or follow project. |
| `Expand Behavior` | Initial expand behavior. | `all`, `none`, `remember`, `by max depth`. |
| `Max Depth Control` | Toolbar control for depth limit. | `yes` only when product needs it. |
| `Hide Depth Indicators Control` | Toolbar control to hide depth markers. | `yes` only when product needs it. |

### Interaction Settings

| Setting | Meaning | Default guidance |
| --- | --- | --- |
| `Create/Edit Surface` | Where create/edit form appears. | `modal` by default; not drawer unless requested/existing. |
| `Modal Size` | Logical modal size. | `md` for ordinary forms. |
| `Create/Edit Modal Width` | Actual desktop width rule. | Bounded desktop modal, around `520px` light forms, `720px` larger forms. |
| `Modal Width Verification` | Required QA for modal width. | Verify actual rendered DOM, especially with portal/teleport UI libraries. |
| `Delete Confirm` | Whether delete needs confirmation. | `yes`. |
| `Row Selection` | When row selection appears. | Only if batch action is enabled unless existing pattern requires it. |
| `Search Area` | Search source. | `use Search / Filters`. |
| `Applied Filter Tags` | Active filter display behavior. | Show closable tags below filter controls. |
| `Route Query Filters` | URL query filter behavior. | `yes` for list/detail navigation. |
| `Advanced Search` | Whether advanced filters exist. | `auto; required when hidden/advanced filters exist`. |
| `Advanced Search Display` | Advanced filter UI. | Icon text trigger opens small modal, one condition per row, apply on confirm. |
| `Visible Filter Rule` | Responsive first-row rule. | Keep visible filters, Reset, and Advanced on same row at 1366/1400px. |
| `Reset Filters` | Whether filter reset action appears. | `yes` whenever search/filter controls exist. |
| `Table Column Settings` | Column settings behavior. | `use Column Settings`. |
| `Clickable Columns` | How links are resolved. | Use `Fields.Link Entity` and `Fields.Link Route Hint`. |
| `Detail Row Action` | Whether Actions column has explicit Detail. | `no` by default; identity/link column navigates. |
| `Success Feedback` | Success toast/message behavior. | `follow project`. |
| `Error Feedback` | Error toast/message behavior. | `follow project`. |

### Detail Page Settings

| Setting | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Enabled` | Whether to generate detail page. | `yes` only when needed. |
| `Detail Route` | Base detail route. | Example: `/orders/:id/`. |
| `Default Tab` | Active tab at base route. | Usually `detail`. |
| `Default Tab Label` | First tab text. | Usually entity/menu label, e.g. `Order`. |
| `Tab Route Pattern` | Route for non-default tabs. | Example: `/orders/:id/:tab/`. |
| `ID Param` | Route param containing entity id. | Usually `id`. |
| `Display Name Field` | Field shown as object title. | Example: `orderNo`, `name`. |
| `Resource Label` | Small label above object title. | Example: `Orders`. |
| `Created Time Field` | Field used for created metadata. **Required when `Enabled: yes` in `Detail Page`.** | Example: `createdAt`; use `createTime` if that is the actual model key. |
| `Updated Time Field` | Field used for updated metadata. **Required when `Enabled: yes` in `Detail Page`.** | Example: `updatedAt`; use `updateTime` if that is the actual model key. |
| `Header Layout` | Detail header structure. | Keep template default. |
| `Back Action` | Back action placement. | Header right back control; style is frontend-owned. |
| `Metadata Display` | Created/updated display style. | Icon + value, no literal labels. |
| `Tabs Source` | Where tabs come from. | `Detail Tabs`. |
| `Default Detail Card Layout` | Card grid behavior. | 50% cards, two per row, wrap. |
| `Detail Card Display` | Key-value card row style. | List rows with dividers. |
| `Related Summary Display` | Related object count card style. | List rows with count badges. |
| `Related Summary Badge Alignment` | Count badge alignment. | Row-end/right aligned compact badge. |
| `Other Tab Table Width` | Width of non-default tab tables. | `100%`. |
| `Other Tab Card List Layout` | Card/gallery tabs layout. | Responsive grid. |
| `Tab Content Gap` | Gap below tab bar. | `16px` for every tab. |
| `Tab Inner Title` | Whether tab content repeats tab label. | Usually `no`. |
| `Tab Badge Count Source` | How badge counts are computed. | Same filtered data source/API total/mock length as rendered tab content. |

### Import / Export

| Setting | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Import.Enabled` | Whether import UI appears. | `yes` only if supported. |
| `File Types` | Accepted file types. | Example: `.csv,.xlsx`. |
| `Template Download` | Whether a template download action appears. | `yes` only if backend/product supports it. |
| `Validation Display` | How import validation errors are shown. | Briefly describe if known. |
| `Export.Enabled` | Whether export UI appears. | `yes` only if supported. |
| `Scope` | Export scope. | `current filters`, `selected rows`, `current page`, `all`. |
| `File Name` | Default download file name. | Example: `orders.xlsx`. |
| `Export Columns` | Columns included in export. | `visible columns`, `all table columns`, or explicit keys. |

### Data And API

| Setting | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Data Source` | Data mode. | Use `api` or `follow project` for real backend specs with concrete endpoints; use `mock` only for demo/test or intentionally frontend-only pages. |
| `Request Client` | Existing frontend request abstraction. | `follow project` unless known. |
| `ID Field` | Stable id field. | Example: `id`, `orderId`, `code`. |
| `List Data Path` | Response path for list rows. | Example: `data.records`. |
| `Total Data Path` | Response path for total. | Example: `data.total`. |
| `Error Message Path` | Response path for error message. | Example: `message`, `error.message`. |

## Basic

Fill the entity identity and navigation metadata.

Recommended values:

- `Entity`: human readable singular name, such as `Order`.
- `Entity Key`: lower camelCase or kebab-compatible key, such as `order`.
- `Page Title`: list page title, such as `Order Management`.
- `Route`: list route, such as `/orders`.
- `Menu Label`: sidebar/menu label, such as `Orders`.
- `Menu Group`: menu group, such as `Operations`.
- `UI Language`: `Follow project` unless the product explicitly requires a language. Do not set `Chinese` merely because backend/upstream labels are Chinese. Backend/upstream specs may contain source-language labels, but the frontend agent must adapt visible UI copy to the existing project language.

## Page Structure

Usually keep template defaults.

Important defaults:

- Page title has no subtitle by default.
- Page actions render in the top-right PageHeader action group.
- Backend/upstream specs should not provide button variants such as `primary`, `ghost`, `outline`, `secondary`, or `danger`. Provide the action/tool intent only; frontend styling is enforced by the frontend skill and existing design system.
- `Columns` is a table tool; its button styling is frontend-owned.
- Table overflow is local to the table container.
- `Actions` column is fixed/sticky right when horizontal table scroll is needed.
- Table data columns come from `Fields` rows where `Table: yes`.

Only change this section when the target app has a known existing project convention or product requirement.

## Fields

`Fields` is the most important section. It drives:

- table columns;
- mock/API row shape;
- cell renderers;
- search/filter defaults;
- form fields;
- detail fields;
- column settings.

Column meanings:

| Column | Meaning | Backend/upstream guidance |
| --- | --- | --- |
| `Key` | Stable frontend/API field key | Prefer API response/request key. |
| `Label` | UI label or source label | Use final UI language when known. If the target app already has a different UI language, the frontend agent adapts/translates this value to the project language. |
| `Type` | Data/display type | Use supported types below. |
| `Table` | Whether it appears in the list table | `yes` for visible business columns. |
| `Filter` | Shorthand filter intent | `no`, `search`, `select`, `dateRange`, etc. Prefer detailed `Search / Filters` when possible. |
| `Form` | Create/edit control type | `input`, `select`, `textarea`, `datePicker`, `hidden`, `disabled`, etc. |
| `Required` | Frontend required validation | `yes` or `no`. |
| `Table Render` | Cell renderer | `text`, `link`, `tag`, `datetime`, `amount`, `boolean`, etc. |
| `Link Entity` | Semantic target entity | Use when the cell should navigate. |
| `Link Route Hint` | Optional route hint | Leave blank if backend does not know frontend route. |
| `Link Param Mapping` | How to fill route params/query | Example: `id=customerId`, `orderId=id`. |
| `Notes` | Clarification | Keep concise. |

Supported `Type` examples:

- `string`, `text`, `longText`
- `number`, `integer`, `amount`, `percent`
- `boolean`
- `enum:Online,Offline`
- `status:Active,Inactive,Pending`
- `date`, `datetime`, `time`
- `email`, `phone`, `url`
- `tag`, `tags`
- `image`, `file`
- `relation:customer`
- `json`

For `json` fields that are editable in forms, include both validation and request transport:

- `validJson` means the frontend must require valid JSON syntax before submit.
- `rawText` means the field is intentionally plain text and non-JSON content is accepted.
- `jsonString` transport means the frontend validates JSON syntax but submits a string, for example `"extra": "{\"firmware\":\"1.0.0\"}"`.
- `jsonObject` transport means the frontend validates JSON syntax and submits the parsed object, for example `"extra": { "firmware": "1.0.0" }`.

Do not leave editable JSON behavior ambiguous. If backend intent is JSON string storage, write `Transport: jsonString` or add a `Field Transport / Encoding` row.

Do not expose technical ids when a display field exists. For example, if the API returns `customerId` and `customerName`, table/detail UI usually displays `customerName`; `customerId` can remain hidden but used for link/request mapping.

## Search / Filters

Use this section to define the search area.

Rules:

- Keyword search should be first when enabled.
- `Reset` appears by default when any filter exists.
- If there are hidden/advanced filters or too many controls for one row, `Advanced` / `More filters` appears and opens a small filter dialog.
- Active filters and route query filters appear as closable tags below the filter controls.

Column meanings:

| Column | Meaning | Example |
| --- | --- | --- |
| `Key` | Frontend filter state key | `keyword` |
| `Label` | UI label | `Keyword` |
| `Control` | Control type | `keyword`, `select`, `dateRange`, `numberRange` |
| `Query Key` | API query parameter | `status`, `createdAtRange` |
| `Source Field` | Related field key | `status` |
| `Options Source` | Options origin | `field enum`, `api:/api/statuses`, `static` |
| `Default` | Initial value | blank, `Active` |
| `Layout` | `basic` or `advanced` | Put low-frequency filters in `advanced`. |
| `Notes` | Clarification |  |

## Actions

Enable only actions that should appear.

Common list actions:

- `Create`
- `Edit`
- `Delete`
- `Detail`
- `Clone/Copy`
- `Import`
- `Export`
- `Batch Delete`
- `Batch Export`

Rules:

- `Create`, `Import`, `Export`, `Batch Export`, and template download are page-level actions.
- `Columns` is a table-tool action.
- Batch actions require row selection.
- `Detail` does not need a row action by default when an identity/link column opens the detail page.
- Every visible action must have a real behavior. A toast-only response such as `Add started` or `Related create defaults applied` is invalid.

## API Contracts

Use one row per enabled action or important data load.

Column meanings:

| Column | Meaning | Example |
| --- | --- | --- |
| `Action` | Action name | `List`, `Create`, `Update`, `Delete`, `Export` |
| `Method` | HTTP method | `GET`, `POST`, `PUT`, `DELETE` |
| `Endpoint` | API endpoint | `/api/orders/:id` |
| `Request Source` | Where request values come from | `filters+pagination`, `form`, `row.id`, `selectedRowKeys` |
| `Request Fields` | Query/body/path fields | `keyword,status,page,pageSize` |
| `Response Data Path` | Path to response data | `data.records`, `data`, `blob` |
| `After Success` | Frontend behavior | `close modal + refresh list`, `download file` |
| `Notes` | Clarification |  |

If API shape is unknown but the project is mock/demo, set `Data Source: mock`. If real API is required and action is enabled, provide enough contract detail to wire it. When a backend/upstream spec includes `Primary List API`, `Detail API`, action-level `API Contract`, or a concrete `List API Contracts` table, the frontend agent should treat it as real API even if the blank template default was not filled.

## Clickable Table Columns

For cells like customer/order/site/tenant that should navigate:

- Set `Table Render: link`.
- Set `Link Entity` to a semantic target such as `customer`, `site`, `tenant`, `shipment`.
- Fill `Link Param Mapping`.
- `Link Route Hint` is optional.

Example:

```md
| customerName | Customer | relation:customer | yes | search | select | yes | link | customer |  | id=customerId | Opens customer detail if route exists |
```

Backend/upstream does not need to know the final frontend route. The frontend agent resolves route from existing router/menu/page files when possible.

## Detail Page

Enable when the entity needs an object detail page.

Route rules:

- Base detail route opens the first/default tab.
- Tab route appends a tab segment.

Example:

```md
- Detail Route: /orders/:id/
- Default Tab: detail
- Default Tab Label: Order
- Tab Route Pattern: /orders/:id/:tab/
```

Header rules:

- Resource/menu label appears above object name and uses theme primary color.
- Object name comes from `Display Name Field`.
- Created/updated metadata uses icons plus values, not literal `Created` / `Updated` text.
- When `Detail Page.Enabled: yes`, both created and updated metadata values are required in the output and should render as icon + value metadata lines.
- If metadata keys are not explicit, map from common aliases (`createdAt`, `created_at`, `createdTime`, `created_time`, `updatedAt`, `updated_at`, `updatedTime`, `updated_time`), and render `-` for any unresolved metadata value.
- Header actions are configurable through `Detail Header Actions`.
- Back action is a visible header action, not weak text.

## Detail Fields

Use this for the first/default detail tab's key-value card.

Column meanings:

| Column | Meaning |
| --- | --- |
| `Key` | Display row key |
| `Label` | Row label |
| `Source Field` | API/detail data field |
| `Display Type` | `text`, `link`, `tag`, `tags`, `progress`, `boolean`, `datetime`, `amount`, etc. |
| `Link Entity` | Optional semantic route target |
| `Link Route Hint` | Optional route hint |
| `Link Param Mapping` | Mapping for route/query params |
| `Empty Display` | Usually `-` |
| `Notes` | Clarification |

Display rules:

- Empty values render `-`.
- Status/enum values render compact tags.
- Boolean values render concise true/false indicators.
- Percent can render progress when appropriate.
- Link fields use theme link color.
- Tags/badges are content-sized, not full-width bars.

## Detail Cards

Use this for cards in the first/default detail tab.

Supported types:

- `keyValue`: primary object information.
- `relatedSummary`: list of related object counts.
- `tags`: marker/tag card.
- `text`: comments/notes.
- `table` / `simpleTable`: related rows.
- `imageList`: image/file preview list.
- `custom`: only when the project has a custom component/pattern.

Rules:

- Cards default to 50% desktop width, two per row, then wrap.
- Dense table cards should use `Width: 100%`.
- `relatedSummary` renders list rows with label left and count badge right.
- Count badges must be compact and match real data totals.

## Detail Section API Contracts

Use this when detail regions load from separate APIs.

Examples:

- Header object data: `/api/orders/:id`
- Related summary counts: `/api/orders/:id/summary`
- Shipments tab: `/api/shipments?orderId=:id`
- Attachments tab: `/api/attachments?objectType=order&objectId=:id`

The `Surface Key` must match a configured card/tab key.

Important columns:

- `Request Mapping`: maps current detail object/route fields to query/path/body.
- `Response Data Path`: rows or object data path.
- `Total/Count Path`: required for pagination, related summary counts, and tab badges.
- `Loading/Error Scope`: usually `header only`, `card only`, or `tab only`.

## Related Summary Navigation

Use this when related-count rows should navigate.

Example:

```md
| shipments | Shipments | shipmentsTotal | shipment | /shipments | list | orderId=id | no | yes | Opens shipment list filtered by current order |
```

Backend/upstream should provide:

- related semantic entity;
- count source;
- target type;
- param/query mapping.

Frontend can resolve actual route from project router if route hint is blank.

## Detail Tabs

Use this for non-default detail tabs.

Supported `Content Type` values:

- `table`: search/filter panel + table + pagination.
- `simpleTable`: table + pagination, no filter area.
- `cardGrid`: responsive card/gallery grid.
- `keyValue`: secondary metadata.
- `timeline`: only when explicitly required or existing project already uses timeline. Changelog defaults to table/simpleTable.

Rules:

- Other tab tables are 100% width.
- Card-grid tabs use responsive grid.
- Related tab/table action buttons use an explicit action-group gap. The default gap is `8px` when the existing project has no action-group spacing token.
- Tab content gap is 16px below tab bar.
- Tab badges are informational, not red/danger by default.
- Tab badge counts must match the same filtered data total used by the tab content.
- Do not repeat the active tab label as an inner title unless the title is more specific.
- Configured tab actions must work.

Column meanings:

| Column | Meaning |
| --- | --- |
| `Key` | Tab key |
| `Label` | Tab text |
| `Route Segment` | URL segment |
| `Content Type` | `table`, `simpleTable`, `cardGrid`, etc. |
| `Badge Source` | Count source |
| `Badge Count Rule` | Usually `same filtered data total as tab content` |
| `Source Entity` | Related entity |
| `Component Reuse` | Existing/reusable panel if known |
| `Fixed Filter Mapping` | How tab data is scoped to current detail object |
| `Actions` | Tab actions such as `Add`, `Export` |
| `Width` | Usually `100%` for tab tables |
| `Inner Title` | Usually `no` |
| `Notes` | Clarification |

## Related Create Defaults

Use this when a related tab has `Add` / `Create`.

The frontend must open the related entity's create modal/component/route and pass contextual defaults.

Example:

```md
| shipment | order detail shipments tab add | orderId=id,customerId=customerId,customerName=customerName | orderId,customerId,customerName | ignore |
```

Rules:

- Matching fields are prefilled.
- Unmatched fields are ignored.
- A visible Add/Create action cannot only show a toast such as `Add started` or `Related create defaults applied`.
- Applying contextual defaults is not enough by itself. The same click must also open the related create modal/component/route.

## Import / Export

Enable only when needed.

Import:

- Provide file types.
- Provide template download only when supported.
- Provide API row for upload when real integration is required.

Export:

- Define scope: current filters, selected rows, all rows, or current page.
- Provide file name when known.
- Provide response type/path, usually `blob`.

## Selection / Batch Actions

Enable selection only when needed by batch actions or existing project pattern.

If `Batch Export` or `Batch Delete` is enabled:

- `Selection Enabled: yes`
- `Selection Key` must be stable.
- Add matching API contract rows.

## Hierarchy / Tree Table

Use only when the data is hierarchical.

Required information:

- ID field;
- parent field or children field;
- indent column;
- expand behavior.

If hierarchy configuration is incomplete, the frontend should generate a normal table and continue with available fields; no interactive follow-up should block generation.

## What Backend/Upstream Should Not Provide

- Pixel-perfect CSS tokens unless design has finalized them.
- Frontend-only implementation details such as component file names unless already agreed.
- Permissions, approval flows, billing, tenant isolation, or persistence semantics unless they are required by this specific UI.
- Fake routes that the frontend cannot resolve. Prefer `Link Entity` plus mapping.
- Placeholder visible actions with no real behavior.

## Quality Checklist Before Sending To Frontend

- Every `Fields.Table: yes` row should have sample/API data or a clear response path.
- Every enabled action has behavior and, when real API is needed, an API contract.
- Search filters have query keys.
- Route query filters are considered for links from detail pages.
- Detail page routes are provided when `Detail Page.Enabled: yes`.
- Detail tab badge source matches tab data total.
- Related `Add/Create` actions include default-value mapping.
- Import/export/batch behavior is enabled only when needed.
- Technical ids are hidden when display names exist.
- The spec does not include unrelated business rules.
