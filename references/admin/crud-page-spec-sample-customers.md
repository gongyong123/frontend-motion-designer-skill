# Admin CRUD Page Spec - Customers

> Example spec 1 of 3. Use with the Orders and Shipments examples to manually verify list/detail generation and cross-page navigation.

## Basic
- Entity: Customer
- Entity Key: customer
- Page Title: Customer Management
- Route: /customers
- Menu Label: Customers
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
| customerNo | Customer No | string | yes | search | disabled | yes | link | customer | /customers/:id/ | id=id | Click to customer detail |
| customerName | Customer | string | yes | search | input | yes | link | customer | /customers/:id/ | id=id | Primary display name |
| tier | Tier | enum:Enterprise,Growth,Starter | yes | select | select | yes | tag |  |  |  |  |
| status | Status | status:Active,Paused,Churn Risk | yes | select | select | yes | tag |  |  |  |  |
| ownerName | Owner | relation:user | yes | select | select | no | text |  |  |  | Account owner |
| ownerId | Owner ID | string | no | no | hidden | no | text |  |  |  | Used for submit |
| contractValue | Contract Value | amount | yes | numberRange | inputNumber | no | amount |  |  |  | USD |
| activeOrders | Active Orders | integer | yes | no | disabled | no | link | order | /orders?customerId=:id | customerId=id | Link to order list filtered by customer |
| createdAt | Created At | datetime | yes | dateRange | disabled | no | datetime |  |  |  | Server generated |
| updatedAt | Updated At | datetime | yes | no | disabled | no | datetime |  |  |  | Server generated |
| note | Note | longText | no | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | customerNo,customerName |  |  | basic | Search customer no/name |
| status | Status | select | status | status | field enum |  | basic |  |
| tier | Tier | select | tier | tier | field enum |  | basic |  |
| ownerId | Owner | select | ownerId | ownerId | api:/api/users/options |  | advanced |  |
| createdAt | Created At | dateRange | createdAtRange | createdAt |  |  | advanced |  |

## Route Query Filters
- Enabled: yes
- Apply On Page Load: yes
- Query Param Source: Search / Filters Query Key plus related/detail navigation params such as tag,objectType,customerId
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
| status | field enum |  | label | value | Active,Paused,Churn Risk |  |
| tier | field enum |  | label | value | Enterprise,Growth,Starter |  |
| ownerId | api | /api/users/options | name | id |  |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| customerName | yes | 2 | 80 |  | Customer name is required |
| tier | yes |  |  |  | Tier is required |
| status | yes |  |  |  | Status is required |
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
- Batch Export: no
- Refresh: no
- Page-Level Actions: Create,Import,Export
- Toolbar Actions: Columns
- Configured Action Behavior: every enabled visible action must define or reuse a response behavior such as modal, route, API, download/upload, confirm, or existing handler; omit actions that cannot respond

## Detail Page
- Enabled: yes
- Detail Route: /customers/:id/
- Default Tab: detail
- Default Tab Label: Customer
- Tab Route Pattern: /customers/:id/:tab/
- ID Param: id
- Display Name Field: customerName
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
| edit | Edit | edit | yes | modal |  | no | Open CustomerModal in edit mode |
| delete | Delete | delete | yes | confirm + API | /api/customers/:id | yes | Use delete confirm |

## Detail Fields
| Key | Label | Source Field | Display Type | Link Entity | Link Route Hint | Link Param Mapping | Empty Display | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| customerNo | Customer No | customerNo | text |  |  |  | - |  |
| customerName | Customer | customerName | text |  |  |  | - |  |
| status | Status | status | tag |  |  |  | - |  |
| tier | Tier | tier | tag |  |  |  | - |  |
| ownerName | Owner | ownerName | text |  |  |  | - | Do not display ownerId directly |
| contractValue | Contract Value | contractValue | amount |  |  |  | - |  |
| activeOrders | Active Orders | activeOrders | link | order | /orders?customerId=:id | customerId=id | - | Link to filtered order list |
| createdAt | Created At | createdAt | datetime |  |  |  | - |  |
| updatedAt | Updated At | updatedAt | datetime |  |  |  | - |  |
| note | Note | note | longText |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main | Customer | keyValue | detail | 50% | Detail Fields |  | Primary detail card |
| relatedSummary | Related Objects | relatedSummary | detail | 50% | orders:orderCount,shipments:shipmentCount |  | Counts from detail data |
| tags | Tags | tags | detail | 50% | tags |  | Optional tag card |
| recentOrders | Recent Orders | simpleTable | detail | 100% | recentOrders |  | Dense table spans full width |

## Detail Section API Contracts
| Surface Key | Surface Type | Method | Endpoint | Request Source | Request Mapping | Response Data Path | Total/Count Path | Loading/Error Scope | Refresh Triggers | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header | GET | /api/customers/:id | route.id | id=id | data |  | header only | route id change | Object identity/header metadata |
| main | card | GET | /api/customers/:id/detail | route.id | id=id | data |  | card only | route id change, update success | Customer key-value card |
| relatedSummary | card | GET | /api/customers/:id/related-summary | route.id | id=id | data |  | card only | route id change, related mutation | Related count marker rows |
| tags | card | GET | /api/customers/:id/tags | route.id | id=id | data.records | data.total | card only | route id change, tag mutation | Tags card |
| recentOrders | card | GET | /api/orders | route.id | customerId=id,page=1,pageSize=5 | data.records | data.total | card only | route id change, order mutation | Recent orders preview |
| orders | tab | GET | /api/orders | route.id+tab filters | customerId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, order mutation | Orders tab |
| shipments | tab | GET | /api/shipments | route.id | customerId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, shipment mutation | Shipments tab |
| attachments | tab | GET | /api/attachments | route.id | objectType=customer,objectId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, attachment mutation | Attachments tab |

## Related Summary Navigation
| Key | Label | Count Source | Target Entity | Target Route Hint | Target Type | Param/Query Mapping | Preserve Current Filters | Empty Count Clickable | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orders | Orders | ordersTotal | order | /orders | list | customerId=id | no | yes | Click to order list filtered by current customer |
| shipments | Shipments | shipmentsTotal | shipment | /shipments | list | customerId=id | no | yes | Click to shipment list filtered by current customer |
| attachments | Attachments | attachmentsTotal | attachment | /attachments | list | objectType=customer,objectId=id | no | yes | Click to customer attachments |

## Tag Navigation
| Card Key | Tag Source | Target Entity | Target Route Hint | Tag Query Key | Additional Query Mapping | Empty State | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tags | tags | customer | /customers | tag | objectType=customer | No tags assigned | Clicking a tag filters the customer list by tag |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail | Customer |  | keyValue |  |  | customer |  |  |  | 50% cards | no | Default tab |
| orders | Orders | orders | table | ordersTotal | same filtered data total as tab content | order | OrderListPanel | customerId=id | Add,Export | 100% | no | Reuse order list panel without page header actions |
| shipments | Shipments | shipments | simpleTable | shipmentsTotal | same filtered data total as tab content | shipment | ShipmentListPanel | customerId=id | Add | 100% | no | Fixed to current customer |
| attachments | Attachments | attachments | cardGrid | attachmentsTotal | same filtered data total as tab content | attachment | AttachmentCardGrid | objectType=customer,objectId=id | Add | responsive grid | no | Customer documents/images; Add opens attachment upload/create surface |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
| order | orders tab add | customerId=id,customerName=customerName | customerId,customerName | ignore |
| shipment | shipments tab add | customerId=id,customerName=customerName | customerId,customerName | ignore |
| attachment | attachments tab add | objectType=customer,objectId=id,objectName=customerName | objectType,objectId,objectName | ignore |

## Selection / Batch Actions
- Selection Enabled: no
- Selection Mode: multiple
- Selection Key: id
- Select Children With Parent: no
- Preserve Selection On Refresh: no
- Batch Actions:

## Column Settings
- Enabled: yes
- Component: follow project or ColumnSettings popover
- Persistence: localStorage
- Storage Key: customers.table.columns
- Configurable Columns: customerNo,customerName,tier,status,ownerName,contractValue,activeOrders,createdAt,updatedAt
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
- Row Selection: only if batch action is enabled
- Search Area: use Search / Filters
- Applied Filter Tags: show all active local and route-query search conditions below the filter controls as closable tags; flex row, left aligned, 8px gap; closing clears the condition and refreshes list
- Route Query Filters: yes; list pages automatically apply route query params as filters when opened from detail pages/related cards
- Advanced Search: auto; required when hidden/advanced filters exist
- Advanced Search Display: icon text trigger opens small modal, one condition per row, apply on confirm
- Visible Filter Rule: responsive one-line layout; at 1366/1400px keep visible filters, Reset, and Advanced on the same row, moving extra filters to Advanced
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: customerNo,customerName,activeOrders
- Detail Row Action: no by default; use customerNo/customerName as the detail link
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
- File Name: customers-export-{yyyyMMdd}.xlsx
- Export Columns: customerNo,customerName,tier,status,ownerName,contractValue,activeOrders,createdAt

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
| List | GET | /api/customers | filters+pagination | keyword,status,tier,ownerId,createdAtRange,page,pageSize | data.records | render table |  |
| Detail | GET | /api/customers/:id | route.id | id | data | render detail |  |
| Create | POST | /api/customers | form | customerName,tier,status,ownerId,contractValue,note | data | close modal + refresh list |  |
| Update | PUT | /api/customers/:id | form+currentRow.id | id,customerName,tier,status,ownerId,contractValue,note | data | close modal + refresh list/detail |  |
| Delete | DELETE | /api/customers/:id | row.id | id | data | refresh list or navigate back | requires confirm |
| Import | POST | /api/customers/import | file | file | data | show import result + refresh list |  |
| Export | GET | /api/customers/export | filters | keyword,status,tier,ownerId,createdAtRange | blob | download file |  |
| Orders Tab List | GET | /api/orders | route.id+tab filters+pagination | customerId,page,pageSize | data.records | render orders tab | fixed customerId=id |
| Orders Tab Create | POST | /api/orders | form+route.id | customerId,customerName,amount,paymentStatus,fulfillmentStatus,ownerId,channel,note | data | close related modal + refresh orders tab + refresh related summary | prefill customerId/customerName from current customer |
| Shipments Tab List | GET | /api/shipments | route.id+pagination | customerId,page,pageSize | data.records | render shipments tab | fixed customerId=id |
| Shipments Tab Create | POST | /api/shipments | form+route.id | customerId,customerName,orderId,carrier,trackingNo,shipmentStatus,shippedAt,exceptionReason | data | close related modal + refresh shipments tab + refresh related summary | prefill customerId/customerName from current customer |
| Attachments Tab Create | POST | /api/attachments | form+route.id | objectType,objectId,objectName,file,description | data | close upload/create surface + refresh attachments tab + refresh related summary | prefill objectType/objectId/objectName from current customer |

## Notes
- Use this with `crud-page-spec-sample-orders.md` and `crud-page-spec-sample-shipments.md`.
- Customer links should route to `/customers/:id/`.
- Order links should route to `/orders/:id/`.
- Shipment links should route to `/shipments/:id/`.
