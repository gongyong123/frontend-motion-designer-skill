# Admin CRUD Page Spec

> Example filled spec for testing `frontend-experience-designer`.
> This is a realistic sample, not the blank upstream template.

## Basic
- Entity: Order
- Entity Key: order
- Page Title: Order Management
- Route: /orders
- Menu Label: Orders
- Menu Group: Operations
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
| id | ID | string | no | no | hidden | yes | text |  |  |  | Stable row id |
| orderNo | Order No | string | yes | search | disabled | yes | link | order |  | id=id | Click to order detail if route exists |
| customerName | Customer | relation:customer | yes | search | select | yes | link | customer |  | customerId=customerId | Resolve customer route from existing app |
| customerId | Customer ID | string | no | no | hidden | yes | text |  |  |  | Used for customer link and submit |
| amount | Amount | amount | yes | numberRange | inputNumber | yes | amount |  |  |  | Currency: USD |
| paymentStatus | Payment Status | status:Paid,Pending,Refunded,Failed | yes | select | select | yes | tag |  |  |  |  |
| fulfillmentStatus | Fulfillment | status:Unfulfilled,Processing,Shipped,Delivered,Cancelled | yes | select | select | yes | tag |  |  |  |  |
| ownerName | Owner | relation:user | yes | select | select | no | text |  |  |  | Sales or operations owner |
| ownerId | Owner ID | string | no | no | hidden | no | text |  |  |  | Used for submit |
| channel | Channel | enum:Website,Mobile App,Marketplace,Partner | yes | select | select | yes | tag |  |  |  |  |
| orderedAt | Ordered At | datetime | yes | dateRange | disabled | no | datetime |  |  |  | Server generated |
| updatedAt | Updated At | datetime | yes | no | disabled | no | datetime |  |  |  | Server generated |
| note | Internal Note | longText | no | no | textarea | no | text |  |  |  | Visible only in create/edit modal |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | orderNo,customerName |  |  | basic | Search order number or customer |
| paymentStatus | Payment Status | select | paymentStatus | paymentStatus | field enum |  | basic |  |
| fulfillmentStatus | Fulfillment | select | fulfillmentStatus | fulfillmentStatus | field enum |  | basic |  |
| channel | Channel | select | channel | channel | field enum |  | advanced |  |
| ownerId | Owner | select | ownerId | ownerId | api:/api/users/options |  | advanced |  |
| orderedAt | Ordered At | dateRange | orderedAtRange | orderedAt |  | last30days | basic |  |
| amount | Amount | numberRange | amountRange | amount |  |  | advanced |  |

## Pagination / Sorting
- Pagination Enabled: yes
- Page Query Key: page
- Page Size Query Key: pageSize
- Default Page Size: 20
- Page Size Options: 10,20,50,100
- Total Data Path: data.total
- Sort Enabled: yes
- Sort Query Key: sortBy
- Order Query Key: sortOrder
- Default Sort: orderedAt desc
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| paymentStatus | field enum |  | label | value | Paid,Pending,Refunded,Failed |  |
| fulfillmentStatus | field enum |  | label | value | Unfulfilled,Processing,Shipped,Delivered,Cancelled |  |
| channel | field enum |  | label | value | Website,Mobile App,Marketplace,Partner |  |
| customerId | api | /api/customers/options | name | id |  | Searchable select if project supports it |
| ownerId | api | /api/users/options | name | id |  |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| customerId | yes |  |  |  | Customer is required |
| amount | yes | 0.01 | 999999.99 |  | Amount must be greater than 0 |
| paymentStatus | yes |  |  |  | Payment status is required |
| fulfillmentStatus | yes |  |  |  | Fulfillment status is required |
| channel | yes |  |  |  | Channel is required |
| note | no |  | 500 |  | Note must be 500 characters or less |

## Actions
- Create: yes
- Edit: yes
- Delete: yes
- Detail: yes
- Clone/Copy: no
- Import: yes
- Export: yes
- Batch Delete: no
- Batch Export: yes
- Refresh: no
- Page-Level Actions: Create,Import,Export,Batch Export
- Toolbar Actions: Columns

## Detail Page
- Enabled: yes
- Detail Route: /orders/:id/
- Default Tab: detail
- Default Tab Label: Order
- Tab Route Pattern: /orders/:id/:tab/
- ID Param: id
- Display Name Field: orderNo
- Resource Label: Orders
- Created Time Field: orderedAt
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
| edit | Edit | edit | yes | modal |  | no | Open OrderModal in edit mode |
| clone | Clone | clone | no | API | /api/orders/:id/clone | no | Optional, disabled in this sample |
| delete | Delete | delete | yes | confirm + API | /api/orders/:id | yes | Use existing delete confirm |

## Detail Fields
| Key | Label | Source Field | Display Type | Link Entity | Link Route Hint | Link Param Mapping | Empty Display | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orderNo | Order No | orderNo | text |  |  |  | - | Main identity |
| customerName | Customer | customerName | link | customer |  | customerId=customerId | - | Do not display customerId directly |
| amount | Amount | amount | amount |  |  |  | - | USD |
| paymentStatus | Payment Status | paymentStatus | tag |  |  |  | - |  |
| fulfillmentStatus | Fulfillment | fulfillmentStatus | tag |  |  |  | - |  |
| ownerName | Owner | ownerName | text |  |  |  | - | Do not display ownerId directly |
| channel | Channel | channel | tag |  |  |  | - |  |
| orderedAt | Ordered At | orderedAt | datetime |  |  |  | - |  |
| updatedAt | Updated At | updatedAt | datetime |  |  |  | - |  |
| note | Internal Note | note | longText |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main | Order | keyValue | detail | 50% | Detail Fields |  | Primary key-value detail card |
| relatedSummary | Related Objects | relatedSummary | detail | 50% | shipments:shipmentCount,invoices:invoiceCount,activities:activityCount |  | Counts come from detail API/mock data |
| tags | Tags | tags | detail | 50% | tags |  | Show project tag component; empty state allowed |
| recentActivity | Recent Activity | simpleTable | detail | 100% | activities |  | Dense table spans full width |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail | Order |  | keyValue |  |  | order |  |  |  | 50% cards | no | Default tab at `/orders/:id/` |
| shipments | Shipments | shipments | table | shipmentsTotal | same filtered data total as tab content | shipment | ShipmentListPanel | orderId=id | Add | 100% | no | Reuse shipment list panel without page header actions |
| invoices | Invoices | invoices | simpleTable | invoicesTotal | same filtered data total as tab content | invoice | InvoiceListPanel | orderId=id | Add,Export | 100% | no | Fixed to current order |
| attachments | Attachments | attachments | cardGrid | attachmentsTotal | same filtered data total as tab content | attachment | AttachmentCardGrid | orderId=id | Add | responsive grid | no | Image/file gallery |
| changelog | Changelog | changelog | simpleTable | changelogTotal | same filtered data total as tab content | changelog | ChangelogTable | objectType=order,objectId=id |  | 100% | no | Default changelog is a table |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
| shipment | shipments tab add | orderId=id,orderNo=orderNo,customerId=customerId | orderId,orderNo,customerId | ignore |
| invoice | invoices tab add | orderId=id,orderNo=orderNo,customerId=customerId | orderId,orderNo,customerId | ignore |
| attachment | attachments tab add | objectType=order,objectId=id,objectName=orderNo | objectType,objectId,objectName | ignore |

## Selection / Batch Actions
- Selection Enabled: yes
- Selection Mode: multiple
- Selection Key: id
- Select Children With Parent: no
- Preserve Selection On Refresh: no
- Batch Actions: Batch Export

## Column Settings
- Enabled: yes
- Component: follow project or ColumnSettings popover
- Persistence: localStorage
- Storage Key: orders.table.columns
- Configurable Columns: orderNo,customerName,amount,paymentStatus,fulfillmentStatus,ownerName,channel,orderedAt,updatedAt
- Exclude Columns: selection,actions
- Column Source: same table column config derived from Fields
- Control Type: checkbox list inside popover/dropdown/modal
- Apply Mode: immediate
- Reset Button: no
- Initial Checked: all configurable columns
- Allow Reorder: yes
- Allow Fixed Columns: follow project
- Allow Resize: follow project
- Display: closed trigger only by default; show column checkbox/reorder list inside popover/dropdown/modal after opening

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
- Create/Edit Modal Width: bounded desktop modal, about 720px because the form has several fields
- Modal Width Verification: verify actual rendered content width after opening; account for UI-library portal/teleport/append-to-body behavior
- Delete Confirm: yes
- Row Selection: use Selection / Batch Actions
- Search Area: use Search / Filters
- Advanced Search: auto; required when hidden/advanced filters exist
- Advanced Search Display: icon text trigger opens small modal, one condition per row, apply on confirm
- Visible Filter Rule: responsive one-line layout; at 1366/1400px keep visible filters, Reset, and Advanced on the same row, moving extra filters to Advanced
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: orderNo,customerName
- Detail Row Action: no by default; use orderNo as the detail link
- Success Feedback: follow project
- Error Feedback: follow project

## Import
- Enabled: yes
- File Types: .csv,.xlsx
- Template Download: yes
- Validation Display: show import result modal with success count, failed count, and failed rows table

## Export
- Enabled: yes
- Scope: current filters
- File Name: orders-export-{yyyyMMdd}.xlsx
- Export Columns: orderNo,customerName,amount,paymentStatus,fulfillmentStatus,ownerName,channel,orderedAt

## Data And API
- Data Source: real-api
- Request Client: follow project
- ID Field: id
- List Data Path: data.records
- Total Data Path: data.total
- Error Message Path: message

## API Contracts
| Action | Method | Endpoint | Request Source | Request Fields | Response Data Path | After Success | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| List | GET | /api/orders | filters+pagination+sorting | keyword,paymentStatus,fulfillmentStatus,channel,ownerId,orderedAtRange,amountRange,page,pageSize,sortBy,sortOrder | data.records | render table | total from data.total |
| Detail | GET | /api/orders/:id | row.id | id | data | open detail | only if Detail is enabled and existing project has detail route/pattern |
| Create | POST | /api/orders | form | customerId,amount,paymentStatus,fulfillmentStatus,ownerId,channel,note | data | close modal + refresh list | only if Create is enabled |
| Update | PUT | /api/orders/:id | form+currentRow.id | id,customerId,amount,paymentStatus,fulfillmentStatus,ownerId,channel,note | data | close modal + refresh list | only if Edit is enabled |
| Delete | DELETE | /api/orders/:id | row.id | id | data | refresh list | only if Delete is enabled; requires confirm |
| Import | POST | /api/orders/import | file | file | data | show import result + refresh list | only if Import is enabled |
| Export | GET | /api/orders/export | filters | keyword,paymentStatus,fulfillmentStatus,channel,ownerId,orderedAtRange,amountRange | blob | download file | only if Export is enabled |
| Batch Export | POST | /api/orders/export | selectedRowKeys | ids | blob | download file | only if Batch Export is enabled |

## Notes
- Do not add permission roles, approval flows, payment rules, shipping rules, or backend auth logic that are not listed here.
- Follow existing project layout, style, UI language, route, state, and component conventions.
- If no matching customer detail route exists, render `customerName` as non-navigating text and mention the unresolved link target.
- Component visual styling should follow the existing or selected UI library defaults while layout follows `references/admin/layout-guidelines.md`. If this is an empty admin scaffold with no stack preference, Naive UI is the default selected library.
