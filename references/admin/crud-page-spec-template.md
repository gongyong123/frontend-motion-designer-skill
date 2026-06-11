# Admin CRUD Page Spec

> Fill this template to describe one admin CRUD/list page for the frontend agent.
> Delete sections or rows that are not needed. Optional features are generated only when enabled here.

## Basic
- Entity:
- Entity Key:
- Page Title:
- Route:
- Menu Label:
- Menu Group:
- UI Language: Follow project
- UI Language Note: keep `Follow project` by default, especially for backend/upstream-generated specs. Do not set this from the source label language. Only set a concrete language when the product UI language is intentionally fixed or changed by the user. Existing project language wins over this spec unless the user explicitly asks to change it.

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
| id | ID | string | yes | no | hidden | yes | text |  |  |  | Stable row id |
| name | Name | string | yes | search | input | yes | link |  |  | id=id |  |
| status | Status | status:Active,Inactive | yes | select | select | yes | tag |  |  |  |  |
| createdAt | Created At | datetime | yes | dateRange | disabled | no | datetime |  |  |  |  |
| remark | Remark | longText | no | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | name |  |  | basic |  |
| status | Status | select | status | status | field enum |  | basic |  |
| createdAt | Created At | dateRange | createdAtRange | createdAt |  |  | advanced |  |

## Route Query Filters
- Enabled: yes
- Apply On Page Load: yes
- Query Param Source: Search / Filters Query Key plus related/detail navigation params
- Applied Filter Tags: show all active local and route-query search conditions below the filter controls as closable tags
- Applied Filter Tags Layout: flex row, left aligned, gap 8px, wrap when needed
- Close Tag Behavior: clear the exact condition, update route query if the condition came from URL params, reset pagination as needed, and refresh list
- Exclude Query Keys From Tags: page,pageSize,sort,order,sortBy,sortOrder

## Pagination / Sorting
- Pagination Enabled: yes
- Page Query Key: page
- Page Size Query Key: pageSize
- Default Page Size: 20
- Page Size Options: 10,20,50,100
- Total Data Path:
- Sort Enabled: no
- Sort Query Key: sort
- Order Query Key: order
- Default Sort:
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| status | field enum |  | label | value | Active,Inactive |  |

## Validation
| Field | Required | Min | Max | Rule | Message |
| --- | --- | --- | --- | --- | --- |
| name | yes |  |  |  |  |
| status | yes |  |  |  |  |
| extra | no |  |  | validJson or rawText | Use `validJson` when frontend must enforce JSON syntax; use `rawText` only when plain text submission is intentional |

## Field Transport / Encoding
| Field | Frontend Control | Validation | Request Transport | Request Example | Notes |
| --- | --- | --- | --- | --- | --- |
| extra | textarea | validJson | jsonString | `"extra": "{\"firmware\":\"1.0.0\"}"` | Validate JSON syntax, submit a JSON string |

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
- Detail Route: /entities/:id/
- Default Tab: detail
- Default Tab Label:
- Tab Route Pattern: /entities/:id/:tab/
- ID Param: id
- Display Name Field: name
- Resource Label:
- Created Time Field: createdAt
- Updated Time Field: updatedAt
- Detail metadata rule: both timestamp fields are required when `Enabled: yes`; each must map to a real field key (for example `createdAt`, `createTime`, `updatedAt`, `updateTime`) or a documented equivalent from detail APIs.
- Header Layout: resource label, display name, created/updated metadata, configurable actions
- Back Action: header right back action (style is frontend-owned)
- Metadata Display: compact metadata rows for created/updated values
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
| name | Name | name | text |  |  |  | - |  |
| status | Status | status | tag |  |  |  | - |  |
| createdAt | Created At | createdAt | datetime |  |  |  | - |  |
| updatedAt | Updated At | updatedAt | datetime |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main |  | keyValue | detail | 50% | Detail Fields |  | Primary detail card |
| tags | Tags | tags | detail | 50% | tags |  | Optional; delete if not needed |

## Detail Section API Contracts
| Surface Key | Surface Type | Method | Endpoint | Request Source | Request Mapping | Response Data Path | Total/Count Path | Loading/Error Scope | Refresh Triggers | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header | GET |  | route.id | id=id | data |  | header only | route id change | Optional if one detail API provides header |
| main | card | GET |  | route.id | id=id | data |  | card only | route id change, update success | Key-value card |
| relatedSummary | card | GET |  | route.id | id=id | data |  | card only | route id change, related mutation | Count marker rows |
| tags | card | GET |  | route.id | id=id | data.records | data.total | card only | route id change, tag mutation | Tags card |
| related | tab | GET |  | route.id+tab filters | entityId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change | Related tab |

## Related Summary Navigation
| Key | Label | Count Source | Target Entity | Target Route Hint | Target Type | Param/Query Mapping | Preserve Current Filters | Empty Count Clickable | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| related | Related | relatedTotal | relatedEntity | /related-entities | list | entityId=id | no | yes | Optional; delete if not needed |

## Tag Navigation
| Card Key | Tag Source | Target Entity | Target Route Hint | Tag Query Key | Additional Query Mapping | Empty State | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tags | tags | entity | /entities | tag | objectType=entity,objectId=id | No tags assigned | Optional; delete if tags are display-only |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail |  |  | keyValue |  |  |  |  |  |  | 50% cards | no | Default tab |
| related | Related | related | table |  | same filtered data total as tab content |  | related list panel | entityId=id | Add | 100% | no | Optional; delete if not needed |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
|  | detail tab table add | relatedEntityId=id |  | ignore |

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
- Column Source: same table column config derived from Fields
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
- Visible Filter Rule: responsive one-line layout; at 1366/1400px keep visible filters, Reset, and Advanced on the same row, moving extra filters to Advanced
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
- Data Source: follow project; use api when API Contracts or other spec sections provide concrete endpoints; use mock only when explicitly requested
- Request Client: follow project
- ID Field: id
- List Data Path:
- Total Data Path:
- Error Message Path:

## API Contracts
| Action | Method | Endpoint | Request Source | Request Fields | Response Data Path | After Success | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| List | GET |  | filters+pagination | keyword,status,page,pageSize |  | render table |  |
| Detail | GET |  | row.id | id |  | open detail | only if Detail is enabled |
| Create | POST |  | form |  |  | close modal + refresh list | only if Create is enabled |
| Update | PUT |  | form+currentRow.id |  |  | close modal + refresh list | only if Edit is enabled |
| Delete | DELETE |  | row.id | id |  | refresh list | only if Delete is enabled; requires confirm |
| Clone/Copy | POST |  | row.id | id |  | refresh list | only if Clone/Copy is enabled |
| Import | POST |  | file | file |  | refresh list | only if Import is enabled |
| Export | GET |  | filters |  | blob | download file | only if Export is enabled |
| Batch Delete | DELETE |  | selectedRowKeys | ids |  | refresh list | only if Batch Delete is enabled |
| Batch Export | POST |  | selectedRowKeys | ids | blob | download file | only if Batch Export is enabled |

## Notes
- Do not add business rules that are not listed here.
- Follow existing project layout, style, UI language, route, state, and component conventions.
- Do not provide frontend visual variants for buttons, badges, or actions, such as primary, ghost, outline, secondary, or danger. Provide action/tool intent and behavior only; frontend styling is owned by the frontend skill and project design system.
