# Admin CRUD Page Spec

Use this when the user provides a structured Markdown spec, a field/action table, or asks for a standard entry document for an admin CRUD page. This is an optional structured input path; natural language requests remain supported. For a clean fill-in document to give upstream agents or backend teammates, use `templates/admin-crud-page-spec-template.md`.

## Priority

1. Existing project architecture, style, UI language, and admin engineering gates still apply.
2. Explicit user instructions in the current request override this spec template.
3. Provided spec values override inferred defaults.
4. Missing optional capabilities must stay absent unless normal project conventions require them.

Do not infer backend contracts, permissions, approval flows, persistence semantics, billing rules, or hidden business logic from this spec. Use frontend placeholders or mock data when needed.

## Required Interpretation Rules

- If the spec is provided, use it as the primary source for entity name, route, menu placement, fields, actions, filters, table columns, form fields, interaction details, link behavior, and API integration.
- If a section is omitted, fall back to `references/admin-system.md` defaults and existing project conventions.
- For optional features such as import, export, batch actions, clone/copy, detail page, row expansion, tree rows, advanced search, or clickable columns: generate the feature only when it is explicitly enabled in the spec or already mandatory in the existing project pattern. Column settings are the exception: they are enabled by default for standard CRUD/list pages and can be disabled with `Column Settings.Enabled: no`.
- Create/edit interactions default to ordinary modal dialogs, not drawers, unless the spec explicitly says drawer or the existing project uses drawers for the same interaction.
- Page-specific create/edit forms must be extracted into page-owned components. The route/view orchestrates table state, filters, selected row, open state, and callbacks.
- Reuse existing table, form, modal, status tag, pagination, toast/message, confirmation, upload, and date-picker patterns before creating new primitives.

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

## Action Rules

- `Create`, `Edit`, and `Delete` control ordinary CRUD actions.
- `Delete` should use an existing confirmation pattern or a normal confirm modal/dialog.
- `Import` should create upload/import UI only when enabled. Keep parsing/API behavior as placeholder unless specified.
- `Export` should create an export button/menu only when enabled. Keep file-generation/API behavior as placeholder unless specified.
- `Batch` actions require row selection. Do not add row selection unless the spec enables selection, enables at least one batch action, or the existing project table pattern requires it.
- Row actions should use the existing action style. If many actions are enabled, use the existing overflow/dropdown pattern.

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
- If hierarchy configuration is incomplete, render a normal table and ask for the missing hierarchy fields instead of guessing.

## API Contract Rules

Use the `API Contracts` table when the backend or upstream agent provides real endpoints. Each enabled action should have a matching API row unless the project intentionally uses mock data or an existing request abstraction hides endpoint details.

- `Action` names should match enabled actions: `List`, `Detail`, `Create`, `Update`, `Delete`, `Clone/Copy`, `Import`, `Export`, `Batch Delete`, `Batch Export`, or project-specific action names.
- `Method` should be an HTTP method or the existing project request abstraction name.
- `Endpoint` may include path params such as `/api/customers/:id`.
- `Request Source` tells the frontend where request values come from, such as `filters+pagination`, `form`, `row.id`, `selectedRowKeys`, `file`, or `none`.
- `Request Fields` lists the request payload/query keys. Use field keys from the `Fields` table where possible.
- `Response Data Path` tells the frontend where the data lives, such as `data.records`, `data.list`, `data`, or `blob`.
- `After Success` describes frontend refresh behavior, such as `refresh list`, `close modal + refresh list`, `remove row locally`, or `download file`.
- If an enabled action has no API contract, create a frontend placeholder or mock only when the spec says `Data Source: mock`; otherwise ask for the missing API detail before wiring real calls.

## Clickable Table Columns

Use this for table cells that navigate to related pages, like linked tenant/site/VLAN/role cells.

- A field is clickable only when the spec marks it as `link`, `clickable`, provides a `Link Entity`, or provides a `Link Route Hint`.
- Clickable cells should use the existing link style or primary-color link token. Do not invent a new green/teal link color unless the project already uses it or the spec requests it.
- Upstream agents do not need to know the frontend router. Prefer semantic targets in `Link Entity`, such as `tenant`, `site`, `vlan`, `role`, `prefix`, or a table/module name.
- `Link Route Hint` is optional. It can be a route pattern, route name, action callback, or placeholder when the upstream knows it. Examples: `/tenants/:tenantId`, `tenantDetail`, `openSiteDetail`, `placeholder`.
- `Link Param Mapping` must define how route params are filled. Examples: `tenantId=tenantId`, `id=id`, `siteId=site.id`, `roleId=roleId`.
- Resolve the final target from existing frontend facts in this order: existing route names/meta, route paths, menu config, page filenames, similar link columns, then API endpoint naming. For example, `Link Entity: tenant` may resolve to an existing tenant detail/list route.
- If `Link Param Mapping` is missing but the resolved route has params, infer only when the field key and route param clearly match, such as field `id` to `:id`. Otherwise ask for the mapping or render a non-navigating value.
- If no matching route/page can be found, create a safe placeholder link/action only when the existing project pattern supports placeholders; otherwise render a non-navigating value and mention that the target route was not found.
- Do not infer new detail pages or related modules from clickable columns unless the spec asks for them.

## Search And Filters

Use the `Search / Filters` table for the search area. The `Fields.Filter` column is a shorthand; this table is the source of truth when both exist.

- Generate a search/filter control only when it appears in `Search / Filters`, `Fields.Filter`, or an existing page pattern requires it.
- `Query Key` should map to the list API query parameter.
- `Source Field` should reference a field key when possible.
- `Control` examples: `keyword`, `input`, `select`, `multiSelect`, `dateRange`, `numberRange`, `switch`, `treeSelect`, `cascader`.
- `Options Source` examples: `static`, `api:<action or endpoint>`, `field enum`, `project dictionary`, `mock`.
- `Default` defines initial value; leave blank for none.
- `Layout` can be `basic`, `advanced`, or an existing project filter-group name.
- Do not invent advanced search, saved filters, or collapsible filters unless the spec enables them or the existing project already has that pattern.

## Pagination And Sorting

Use this for list API pagination and sort behavior.

- Generate pagination when `Pagination.Enabled: yes`, when `Page Structure.Pagination: yes`, or when the existing list page pattern requires it.
- `Page Query Key` and `Page Size Query Key` should match backend list API query params.
- `Total Data Path` should match the list API response.
- Sortable fields should come from table fields or explicit sort config.
- Do not invent server-side sort params if the backend does not provide them. Use client-side sort only when the existing project pattern supports it or the spec says so.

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
- Do not invent complex business validation; ask or leave a placeholder when unclear.

## Column Settings

Use this for table column show/hide, ordering, fixed columns, width, or density preferences.

- Column settings are enabled by default for standard admin CRUD/list pages.
- Generate the feature unless `Column Settings.Enabled: no`, the spec explicitly disables it, or messy-project triage says adding shared table preference code is unsafe.
- Reuse existing table preference components, table-library features, stores, or persistence helpers first.
- If no existing capability exists, create a lightweight component/helper compatible with the current stack.
- Persist locally by default, such as with `localStorage`, unless the spec or project provides a server-side user preference API.
- Configurable columns should usually include business data columns and exclude selection/action columns unless the spec says otherwise.
- Do not build saved views, server preferences, or multi-user preference systems unless explicitly specified.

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
- Results Count: follow project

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
- Sort Enabled: yes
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
- Delete Confirm: yes
- Row Selection: only if batch action is enabled
- Search Area: use Search / Filters
- Advanced Search: no
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: use Fields.Link Entity and Fields.Link Route Hint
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
```
