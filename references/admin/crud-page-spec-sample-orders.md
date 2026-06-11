# Admin CRUD Page Spec - Orders

> Example spec 2 of 3. Use with the Customers and Shipments examples to manually verify cross-page detail navigation.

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
| orderNo | Order No | string | yes | search | disabled | yes | link | order | /orders/:id/ | id=id | Click to order detail |
| customerName | Customer | relation:customer | yes | search | select | yes | link | customer | /customers/:customerId/ | id=customerId | Resolve customer detail |
| customerId | Customer ID | string | no | no | hidden | yes | text |  |  |  | Used for customer link and submit |
| amount | Amount | amount | yes | numberRange | inputNumber | yes | amount |  |  |  | USD |
| paymentStatus | Payment Status | status:Paid,Pending,Refunded,Failed | yes | select | select | yes | tag |  |  |  |  |
| fulfillmentStatus | Fulfillment | status:Unfulfilled,Processing,Shipped,Delivered,Cancelled | yes | select | select | yes | tag |  |  |  |  |
| shipmentNo | Latest Shipment | relation:shipment | yes | search | disabled | no | link | shipment | /shipments/:shipmentId/ | id=shipmentId | Link to shipment detail |
| shipmentId | Shipment ID | string | no | no | hidden | no | text |  |  |  | Do not display directly |
| ownerName | Owner | relation:user | yes | select | select | no | text |  |  |  |  |
| ownerId | Owner ID | string | no | no | hidden | no | text |  |  |  | Used for submit |
| channel | Channel | enum:Website,Mobile App,Marketplace,Partner | yes | select | select | yes | tag |  |  |  |  |
| orderedAt | Ordered At | datetime | yes | dateRange | disabled | no | datetime |  |  |  |  |
| updatedAt | Updated At | datetime | yes | no | disabled | no | datetime |  |  |  |  |
| note | Internal Note | longText | no | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | orderNo,customerName,shipmentNo |  |  | basic | Search order/customer/shipment |
| paymentStatus | Payment Status | select | paymentStatus | paymentStatus | field enum |  | basic |  |
| fulfillmentStatus | Fulfillment | select | fulfillmentStatus | fulfillmentStatus | field enum |  | basic |  |
| customerId | Customer | select | customerId | customerId | api:/api/customers/options |  | advanced |  |
| channel | Channel | select | channel | channel | field enum |  | advanced |  |
| orderedAt | Ordered At | dateRange | orderedAtRange | orderedAt |  | last30days | advanced | Keep in Advanced by default so first-row filters, Reset, and Advanced fit at 1366/1400px |
| amount | Amount | numberRange | amountRange | amount |  |  | advanced |  |

## Route Query Filters
- Enabled: yes
- Apply On Page Load: yes
- Query Param Source: Search / Filters Query Key plus related/detail navigation params such as customerId,orderId,tag,objectType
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
- Total Data Path: data.total
- Sort Enabled: no
- Sort Query Key: sortBy
- Order Query Key: sortOrder
- Default Sort:
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| paymentStatus | field enum |  | label | value | Paid,Pending,Refunded,Failed |  |
| fulfillmentStatus | field enum |  | label | value | Unfulfilled,Processing,Shipped,Delivered,Cancelled |  |
| channel | field enum |  | label | value | Website,Mobile App,Marketplace,Partner |  |
| customerId | api | /api/customers/options | customerName | id |  | Searchable select |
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
- Configured Action Behavior: every enabled visible action must define or reuse a response behavior such as modal, route, API, download/upload, confirm, or existing handler; omit actions that cannot respond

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
| delete | Delete | delete | yes | confirm + API | /api/orders/:id | yes | Use delete confirm |

## Detail Fields
| Key | Label | Source Field | Display Type | Link Entity | Link Route Hint | Link Param Mapping | Empty Display | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orderNo | Order No | orderNo | text |  |  |  | - | Main identity |
| customerName | Customer | customerName | link | customer | /customers/:customerId/ | id=customerId | - | Do not display customerId directly |
| amount | Amount | amount | amount |  |  |  | - | USD |
| paymentStatus | Payment Status | paymentStatus | tag |  |  |  | - |  |
| fulfillmentStatus | Fulfillment | fulfillmentStatus | tag |  |  |  | - |  |
| shipmentNo | Latest Shipment | shipmentNo | link | shipment | /shipments/:shipmentId/ | id=shipmentId | - | Do not display shipmentId directly |
| ownerName | Owner | ownerName | text |  |  |  | - |  |
| channel | Channel | channel | tag |  |  |  | - |  |
| orderedAt | Ordered At | orderedAt | datetime |  |  |  | - |  |
| updatedAt | Updated At | updatedAt | datetime |  |  |  | - |  |
| note | Internal Note | note | longText |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main | Order | keyValue | detail | 50% | Detail Fields |  | Primary detail card |
| relatedSummary | Related Objects | relatedSummary | detail | 50% | shipments:shipmentCount,attachments:attachmentCount |  | Counts from detail data |
| tags | Tags | tags | detail | 50% | tags |  | Optional tags |
| shipmentsPreview | Shipments | simpleTable | detail | 100% | recentShipments | Add | Dense table spans full width |

## Detail Section API Contracts
| Surface Key | Surface Type | Method | Endpoint | Request Source | Request Mapping | Response Data Path | Total/Count Path | Loading/Error Scope | Refresh Triggers | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header | GET | /api/orders/:id | route.id | id=id | data |  | header only | route id change | Object identity/header metadata |
| main | card | GET | /api/orders/:id/detail | route.id | id=id | data |  | card only | route id change, update success | Order key-value card |
| relatedSummary | card | GET | /api/orders/:id/related-summary | route.id | id=id | data |  | card only | route id change, related mutation | Related count marker rows |
| tags | card | GET | /api/orders/:id/tags | route.id | id=id | data.records | data.total | card only | route id change, tag mutation | Tags card |
| shipmentsPreview | card | GET | /api/shipments | route.id | orderId=id,page=1,pageSize=5 | data.records | data.total | card only | route id change, shipment mutation | Shipment preview card |
| shipments | tab | GET | /api/shipments | route.id+tab filters | orderId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, shipment mutation | Shipments tab |
| attachments | tab | GET | /api/attachments | route.id | objectType=order,objectId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, attachment mutation | Attachments tab |
| changelog | tab | GET | /api/changelog | route.id | objectType=order,objectId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change | Changelog tab |

## Related Summary Navigation
| Key | Label | Count Source | Target Entity | Target Route Hint | Target Type | Param/Query Mapping | Preserve Current Filters | Empty Count Clickable | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| shipments | Shipments | shipmentsTotal | shipment | /shipments | list | orderId=id | no | yes | Click to shipment list filtered by current order |
| attachments | Attachments | attachmentsTotal | attachment | /attachments | list | objectType=order,objectId=id | no | yes | Click to order attachments |

## Tag Navigation
| Card Key | Tag Source | Target Entity | Target Route Hint | Tag Query Key | Additional Query Mapping | Empty State | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tags | tags | order | /orders | tag | objectType=order | No tags assigned | Clicking a tag filters the order list by tag |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail | Order |  | keyValue |  |  | order |  |  |  | 50% cards | no | Default tab |
| shipments | Shipments | shipments | table | shipmentsTotal | same filtered data total as tab content | shipment | ShipmentListPanel | orderId=id | Add,Export | 100% | no | Reuse shipment list panel without page header actions |
| attachments | Attachments | attachments | cardGrid | attachmentsTotal | same filtered data total as tab content | attachment | AttachmentCardGrid | objectType=order,objectId=id | Add | responsive grid | no | Order files/images; Add opens attachment upload/create surface |
| changelog | Changelog | changelog | simpleTable | changelogTotal | same filtered data total as tab content | changelog | ChangelogTable | objectType=order,objectId=id |  | 100% | no | Default changelog is a table |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
| shipment | shipments tab add | orderId=id,orderNo=orderNo,customerId=customerId,customerName=customerName | orderId,orderNo,customerId,customerName | ignore |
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
- Configurable Columns: orderNo,customerName,amount,paymentStatus,fulfillmentStatus,shipmentNo,ownerName,channel,orderedAt,updatedAt
- Exclude Columns: selection,actions
- Column Source: same table column config derived from Fields
- Control Type: checkbox list inside popover/dropdown/modal
- Apply Mode: immediate
- Reset Button: no
- Initial Checked: all configurable columns
- Allow Reorder: yes
- Allow Fixed Columns: follow project
- Allow Resize: follow project

## Interaction
- Create/Edit Surface: modal
- Modal Size: md
- Create/Edit Modal Width: bounded desktop modal, about 720px because the form has several fields
- Modal Width Verification: verify actual rendered content width after opening; account for UI-library portal/teleport/append-to-body behavior
- Delete Confirm: yes
- Row Selection: use Selection / Batch Actions
- Search Area: use Search / Filters
- Applied Filter Tags: show all active local and route-query search conditions below the filter controls as closable tags; flex row, left aligned, 8px gap; closing clears the condition and refreshes list
- Route Query Filters: yes; list pages automatically apply route query params as filters when opened from detail pages/related cards
- Advanced Search: auto; required when hidden/advanced filters exist
- Advanced Search Display: icon text trigger opens small modal, one condition per row, apply on confirm
- Visible Filter Rule: responsive one-line layout; at 1366/1400px keep visible filters, Reset, and Advanced on the same row, moving extra filters to Advanced
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: orderNo,customerName,shipmentNo
- Detail Row Action: no by default; use orderNo as the detail link
- Success Feedback: follow project
- Error Feedback: follow project

## Import
- Enabled: yes
- File Types: .csv,.xlsx
- Template Download: yes
- Validation Display: show import result modal

## Export
- Enabled: yes
- Scope: current filters
- File Name: orders-export-{yyyyMMdd}.xlsx
- Export Columns: orderNo,customerName,amount,paymentStatus,fulfillmentStatus,shipmentNo,ownerName,channel,orderedAt

## Data And API
- Data Source: mock
- Request Client: follow project
- ID Field: id
- List Data Path: data.records
- Total Data Path: data.total
- Error Message Path: message

## API Contracts
| Action | Method | Endpoint | Request Source | Request Fields | Response Data Path | After Success | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| List | GET | /api/orders | filters+pagination | keyword,paymentStatus,fulfillmentStatus,customerId,channel,orderedAtRange,amountRange,page,pageSize | data.records | render table |  |
| Detail | GET | /api/orders/:id | route.id | id | data | render detail |  |
| Create | POST | /api/orders | form | customerId,amount,paymentStatus,fulfillmentStatus,ownerId,channel,note | data | close modal + refresh list |  |
| Update | PUT | /api/orders/:id | form+currentRow.id | id,customerId,amount,paymentStatus,fulfillmentStatus,ownerId,channel,note | data | close modal + refresh list/detail |  |
| Delete | DELETE | /api/orders/:id | row.id | id | data | refresh list or navigate back | requires confirm |
| Import | POST | /api/orders/import | file | file | data | show import result + refresh list |  |
| Export | GET | /api/orders/export | filters | keyword,paymentStatus,fulfillmentStatus,customerId,channel,orderedAtRange,amountRange | blob | download file |  |
| Batch Export | POST | /api/orders/export | selectedRowKeys | ids | blob | download file |  |
| Shipments Tab List | GET | /api/shipments | route.id+tab filters+pagination | orderId,page,pageSize | data.records | render shipments tab | fixed orderId=id |
| Shipments Tab Create | POST | /api/shipments | form+route.id | orderId,orderNo,customerId,customerName,carrier,trackingNo,shipmentStatus,shippedAt,exceptionReason | data | close related modal + refresh shipments tab + refresh related summary | prefill orderId/orderNo/customerId/customerName from current order |
| Attachments Tab Create | POST | /api/attachments | form+route.id | objectType,objectId,objectName,file,description | data | close upload/create surface + refresh attachments tab + refresh related summary | prefill objectType/objectId/objectName from current order |

## Notes
- Use this with `crud-page-spec-sample-customers.md` and `crud-page-spec-sample-shipments.md`.
- Order links should route to `/orders/:id/`.
- Customer links should route to `/customers/:id/`.
- Shipment links should route to `/shipments/:id/`.
