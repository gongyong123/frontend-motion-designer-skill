# Admin CRUD + Detail Example Specs

These three example specs describe related admin entities. They are documentation and manual QA material for maintainers, not special trigger phrases for the skill. Normal user requests should still be interpreted through project inspection, `crud-page-spec.md`, `detail-layout-guidelines.md`, and the provided fields/routes/actions.

## Samples

1. `crud-page-spec-sample-customers.md`
   - List route: `/customers`
   - Detail route: `/customers/:id/`
   - Related tabs: `/customers/:id/orders/`, `/customers/:id/shipments/`, `/customers/:id/attachments/`

2. `crud-page-spec-sample-orders.md`
   - List route: `/orders`
   - Detail route: `/orders/:id/`
   - Related tabs: `/orders/:id/shipments/`, `/orders/:id/attachments/`, `/orders/:id/changelog/`

3. `crud-page-spec-sample-shipments.md`
   - List route: `/shipments`
   - Detail route: `/shipments/:id/`
   - Related tabs: `/shipments/:id/events/`, `/shipments/:id/attachments/`, `/shipments/:id/changelog/`

## Intended Navigation Links

- Customer list row:
  - `Customer No` / `Customer` -> `/customers/:id/`
  - `Active Orders` -> `/orders?customerId=:id`

- Customer detail:
  - Orders tab rows -> `/orders/:id/`
  - Shipments tab rows -> `/shipments/:id/`
  - Add Order should open the Order create modal/component and prefill `customerId` and `customerName`.
  - Add Shipment should open the Shipment create modal/component and prefill `customerId` and `customerName`.

- Order list row:
  - `Order No` -> `/orders/:id/`
  - `Customer` -> `/customers/:customerId/`
  - `Latest Shipment` -> `/shipments/:shipmentId/`

- Order detail:
  - `Customer` key-value field -> `/customers/:customerId/`
  - `Latest Shipment` key-value field -> `/shipments/:shipmentId/`
  - Shipments tab rows -> `/shipments/:id/`
  - Add Shipment should open the Shipment create modal/component and prefill `orderId`, `orderNo`, `customerId`, and `customerName`.

- Shipment list row:
  - `Shipment No` -> `/shipments/:id/`
  - `Order No` -> `/orders/:orderId/`
  - `Customer` -> `/customers/:customerId/`

- Shipment detail:
  - `Order No` key-value field -> `/orders/:orderId/`
  - `Customer` key-value field -> `/customers/:customerId/`
  - Events tab is a simple 100% table.
  - Attachments tab is a responsive card grid.

## Example Maintainer Prompt

```text
使用 frontend-experience-designer。请根据以下三个 spec 生成 Customers、Orders、Shipments 三个后台 CRUD 页面和详情页，并实现它们之间的列表/详情/关联 tab 跳转：
- references/admin/crud-page-spec-sample-customers.md
- references/admin/crud-page-spec-sample-orders.md
- references/admin/crud-page-spec-sample-shipments.md
```

## Manual QA Standard

- All three list routes render with fields from their own `Fields` table.
- Every page has page-owned create/edit modal components.
- Detail tabs use route state, not only local state.
- `/customers/:id/`, `/orders/:id/`, and `/shipments/:id/` open the default detail tab.
- Child routes such as `/orders/:id/shipments/` open the correct tab directly.
- Configured links navigate to the target detail/list route.
- Search/filter toolbars render `Reset` whenever filters exist and render `Advanced` / `More filters` whenever hidden or advanced filters exist.
- Table column settings render real controls for every configurable data column, with every configurable data column checked initially.
- Dense tables use table-local horizontal scroll when needed and keep the Actions column fixed/sticky right.
- Related Add actions open real create modal/component/route behavior, pass matching default values, and ignore unmatched defaults.
- No configured related Add action may be implemented as a toast-only response such as `Add started` or `Related create defaults applied`.
- Related tab/table action buttons, such as Add and Export above a tab table, keep an explicit gap and never touch.
- Detail tab badges match the same filtered data total used by the tab content.
- Non-default related tab tables are 100% width.
- Card-grid tabs are responsive.
