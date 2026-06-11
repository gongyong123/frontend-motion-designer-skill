# Admin CRUD Page Spec - Shipments

> Example spec 3 of 3. Use with the Customers and Orders examples to manually verify related detail navigation and contextual creation.

## Basic
- Entity: Shipment
- Entity Key: shipment
- Page Title: Shipment Management
- Route: /shipments
- Menu Label: Shipments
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
| shipmentNo | Shipment No | string | yes | search | disabled | yes | link | shipment | /shipments/:id/ | id=id | Click to shipment detail |
| orderNo | Order No | relation:order | yes | search | select | yes | link | order | /orders/:orderId/ | id=orderId | Resolve order detail |
| orderId | Order ID | string | no | no | hidden | yes | text |  |  |  | Used for order link and submit |
| customerName | Customer | relation:customer | yes | search | select | yes | link | customer | /customers/:customerId/ | id=customerId | Resolve customer detail |
| customerId | Customer ID | string | no | no | hidden | yes | text |  |  |  | Used for customer link and submit |
| carrier | Carrier | enum:DHL,FedEx,UPS,SF Express | yes | select | select | yes | tag |  |  |  |  |
| trackingNo | Tracking No | string | yes | search | input | no | text |  |  |  |  |
| shipmentStatus | Status | status:Pending,In Transit,Delivered,Exception,Cancelled | yes | select | select | yes | tag |  |  |  |  |
| progress | Progress | percent | yes | no | disabled | no | progress |  |  |  |  |
| shippedAt | Shipped At | datetime | yes | dateRange | dateTime | no | datetime |  |  |  |  |
| deliveredAt | Delivered At | datetime | yes | dateRange | disabled | no | datetime |  |  |  |  |
| updatedAt | Updated At | datetime | yes | no | disabled | no | datetime |  |  |  |  |
| exceptionReason | Exception Reason | longText | no | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | shipmentNo,orderNo,customerName,trackingNo |  |  | basic | Search shipment/order/customer/tracking |
| shipmentStatus | Status | select | shipmentStatus | shipmentStatus | field enum |  | basic |  |
| carrier | Carrier | select | carrier | carrier | field enum |  | basic |  |
| customerId | Customer | select | customerId | customerId | api:/api/customers/options |  | advanced |  |
| orderId | Order | select | orderId | orderId | api:/api/orders/options |  | advanced |  |
| shippedAt | Shipped At | dateRange | shippedAtRange | shippedAt |  |  | advanced |  |

## Route Query Filters
- Enabled: yes
- Apply On Page Load: yes
- Query Param Source: Search / Filters Query Key plus related/detail navigation params such as customerId,orderId,shipmentId,tag,objectType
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
| shipmentStatus | field enum |  | label | value | Pending,In Transit,Delivered,Exception,Cancelled |  |
| carrier | field enum |  | label | value | DHL,FedEx,UPS,SF Express |  |
| customerId | api | /api/customers/options | customerName | id |  |  |
| orderId | api | /api/orders/options | orderNo | id |  |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| orderId | yes |  |  |  | Order is required |
| customerId | yes |  |  |  | Customer is required |
| carrier | yes |  |  |  | Carrier is required |
| shipmentStatus | yes |  |  |  | Status is required |
| trackingNo | no |  | 80 |  | Tracking no must be 80 characters or less |
| exceptionReason | no |  | 500 |  | Exception reason must be 500 characters or less |

## Actions
- Create: yes
- Edit: yes
- Delete: yes
- Detail: yes
- Clone/Copy: no
- Import: no
- Export: yes
- Batch Delete: no
- Batch Export: yes
- Refresh: no
- Page-Level Actions: Create,Export,Batch Export
- Toolbar Actions: Columns
- Configured Action Behavior: every enabled visible action must define or reuse a response behavior such as modal, route, API, download/upload, confirm, or existing handler; omit actions that cannot respond

## Detail Page
- Enabled: yes
- Detail Route: /shipments/:id/
- Default Tab: detail
- Default Tab Label: Shipment
- Tab Route Pattern: /shipments/:id/:tab/
- ID Param: id
- Display Name Field: shipmentNo
- Resource Label: Shipments
- Created Time Field: shippedAt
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
| edit | Edit | edit | yes | modal |  | no | Open ShipmentModal in edit mode |
| markDelivered | Mark Delivered | custom | yes | confirm + API | /api/shipments/:id/mark-delivered | yes | In mock mode, use a real confirm and update local/detail state; do not render toast-only placeholder |
| delete | Delete | delete | yes | confirm + API | /api/shipments/:id | yes | Use delete confirm |

## Detail Fields
| Key | Label | Source Field | Display Type | Link Entity | Link Route Hint | Link Param Mapping | Empty Display | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| shipmentNo | Shipment No | shipmentNo | text |  |  |  | - | Main identity |
| orderNo | Order No | orderNo | link | order | /orders/:orderId/ | id=orderId | - | Do not display orderId directly |
| customerName | Customer | customerName | link | customer | /customers/:customerId/ | id=customerId | - | Do not display customerId directly |
| carrier | Carrier | carrier | tag |  |  |  | - |  |
| trackingNo | Tracking No | trackingNo | text |  |  |  | - |  |
| shipmentStatus | Status | shipmentStatus | tag |  |  |  | - |  |
| progress | Progress | progress | progress |  |  |  | - | Percent renders progress |
| shippedAt | Shipped At | shippedAt | datetime |  |  |  | - |  |
| deliveredAt | Delivered At | deliveredAt | datetime |  |  |  | - |  |
| updatedAt | Updated At | updatedAt | datetime |  |  |  | - |  |
| exceptionReason | Exception Reason | exceptionReason | longText |  |  |  | - |  |

## Detail Cards
| Key | Title | Type | Tab | Width | Fields/Source | Actions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| main | Shipment | keyValue | detail | 50% | Detail Fields |  | Primary detail card |
| relatedSummary | Related Objects | relatedSummary | detail | 50% | events:eventCount,attachments:attachmentCount |  | Counts from detail data |
| tags | Tags | tags | detail | 50% | tags |  | Optional tags |
| latestEvents | Latest Events | simpleTable | detail | 100% | recentEvents |  | Dense event table spans full width |

## Detail Section API Contracts
| Surface Key | Surface Type | Method | Endpoint | Request Source | Request Mapping | Response Data Path | Total/Count Path | Loading/Error Scope | Refresh Triggers | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header | GET | /api/shipments/:id | route.id | id=id | data |  | header only | route id change | Object identity/header metadata |
| main | card | GET | /api/shipments/:id/detail | route.id | id=id | data |  | card only | route id change, update success | Shipment key-value card |
| relatedSummary | card | GET | /api/shipments/:id/related-summary | route.id | id=id | data |  | card only | route id change, related mutation | Related count marker rows |
| tags | card | GET | /api/shipments/:id/tags | route.id | id=id | data.records | data.total | card only | route id change, tag mutation | Tags card |
| latestEvents | card | GET | /api/shipment-events | route.id | shipmentId=id,page=1,pageSize=5 | data.records | data.total | card only | route id change, event mutation | Latest event preview |
| events | tab | GET | /api/shipment-events | route.id | shipmentId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, event mutation | Events tab |
| attachments | tab | GET | /api/attachments | route.id | objectType=shipment,objectId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change, attachment mutation | Attachments tab |
| changelog | tab | GET | /api/changelog | route.id | objectType=shipment,objectId=id,page=page,pageSize=pageSize | data.records | data.total | tab only | tab open, pagination/filter change | Changelog tab |

## Related Summary Navigation
| Key | Label | Count Source | Target Entity | Target Route Hint | Target Type | Param/Query Mapping | Preserve Current Filters | Empty Count Clickable | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| events | Events | eventsTotal | shipmentEvent | /shipment-events | list | shipmentId=id | no | yes | Click to event list filtered by current shipment |
| attachments | Attachments | attachmentsTotal | attachment | /attachments | list | objectType=shipment,objectId=id | no | yes | Click to shipment attachments |
| changelog | Changelog | changelogTotal | changelog | /changelog | list | objectType=shipment,objectId=id | no | yes | Click to shipment changelog |

## Tag Navigation
| Card Key | Tag Source | Target Entity | Target Route Hint | Tag Query Key | Additional Query Mapping | Empty State | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tags | tags | shipment | /shipments | tag | objectType=shipment | No tags assigned | Clicking a tag filters the shipment list by tag |

## Detail Tabs
| Key | Label | Route Segment | Content Type | Badge Source | Badge Count Rule | Source Entity | Component Reuse | Fixed Filter Mapping | Actions | Width | Inner Title | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| detail | Shipment |  | keyValue |  |  | shipment |  |  |  | 50% cards | no | Default tab |
| events | Events | events | simpleTable | eventsTotal | same filtered data total as tab content | shipmentEvent | ShipmentEventTable | shipmentId=id | Add | 100% | no | Fixed to current shipment |
| attachments | Attachments | attachments | cardGrid | attachmentsTotal | same filtered data total as tab content | attachment | AttachmentCardGrid | objectType=shipment,objectId=id | Add | responsive grid | no | Shipment files/images; Add opens attachment upload/create surface |
| changelog | Changelog | changelog | simpleTable | changelogTotal | same filtered data total as tab content | changelog | ChangelogTable | objectType=shipment,objectId=id |  | 100% | no | Default changelog is a table |

## Related Create Defaults
| Related Entity | Trigger Location | Default Values Mapping | Target Form Fields | On Unmatched Field |
| --- | --- | --- | --- | --- |
| shipmentEvent | events tab add | shipmentId=id,shipmentNo=shipmentNo,orderId=orderId | shipmentId,shipmentNo,orderId | ignore |
| attachment | attachments tab add | objectType=shipment,objectId=id,objectName=shipmentNo | objectType,objectId,objectName | ignore |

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
- Storage Key: shipments.table.columns
- Configurable Columns: shipmentNo,orderNo,customerName,carrier,trackingNo,shipmentStatus,progress,shippedAt,deliveredAt,updatedAt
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
- Clickable Columns: shipmentNo,orderNo,customerName
- Detail Row Action: no by default; use shipmentNo as the detail link
- Success Feedback: follow project
- Error Feedback: follow project

## Import
- Enabled: no
- File Types:
- Template Download: no
- Validation Display:

## Export
- Enabled: yes
- Scope: current filters
- File Name: shipments-export-{yyyyMMdd}.xlsx
- Export Columns: shipmentNo,orderNo,customerName,carrier,trackingNo,shipmentStatus,progress,shippedAt,deliveredAt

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
| List | GET | /api/shipments | filters+pagination | keyword,shipmentStatus,carrier,customerId,orderId,shippedAtRange,page,pageSize | data.records | render table |  |
| Detail | GET | /api/shipments/:id | route.id | id | data | render detail |  |
| Create | POST | /api/shipments | form | orderId,customerId,carrier,trackingNo,shipmentStatus,shippedAt,exceptionReason | data | close modal + refresh list |  |
| Update | PUT | /api/shipments/:id | form+currentRow.id | id,orderId,customerId,carrier,trackingNo,shipmentStatus,shippedAt,exceptionReason | data | close modal + refresh list/detail |  |
| Delete | DELETE | /api/shipments/:id | row.id | id | data | refresh list or navigate back | requires confirm |
| Mark Delivered | POST | /api/shipments/:id/mark-delivered | route.id | id | data | refresh detail | optional custom action |
| Export | GET | /api/shipments/export | filters | keyword,shipmentStatus,carrier,customerId,orderId,shippedAtRange | blob | download file |  |
| Batch Export | POST | /api/shipments/export | selectedRowKeys | ids | blob | download file |  |
| Events Tab List | GET | /api/shipment-events | route.id+pagination | shipmentId,page,pageSize | data.records | render events tab | fixed shipmentId=id |
| Events Tab Create | POST | /api/shipment-events | form+route.id | shipmentId,shipmentNo,orderId,eventType,status,occurredAt,note | data | close related modal + refresh events tab + refresh related summary | prefill shipmentId/shipmentNo/orderId from current shipment |
| Attachments Tab Create | POST | /api/attachments | form+route.id | objectType,objectId,objectName,file,description | data | close upload/create surface + refresh attachments tab + refresh related summary | prefill objectType/objectId/objectName from current shipment |

## Notes
- Use this with `crud-page-spec-sample-customers.md` and `crud-page-spec-sample-orders.md`.
- Shipment links should route to `/shipments/:id/`.
- Order links should route to `/orders/:id/`.
- Customer links should route to `/customers/:id/`.
