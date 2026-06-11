# Admin Layout Guidelines

Use this file for mandatory admin shell and CRUD/list layout rules. It intentionally does not define a custom visual design system. For object detail pages, route-driven tabs, key-value cards, related cards, and related tab layouts, use `references/admin/detail-layout-guidelines.md`.

For any admin CRUD/list/management page, this layout contract is a blocking generation requirement. A page that compiles but violates this layout is not complete. Do not reinterpret CRUD as a dashboard, landing page, generic card list, page-local app shell, or loose demo table.

Agents generating CRUD pages must use this document as an implementation checklist, not inspiration. If a requested or inferred CRUD page cannot satisfy these rules in the current project structure, stop and report the blocking structure issue instead of generating a looser page.

## Visual Styling Source

- For component visual styling, follow the current or selected UI library defaults: button height, border radius, input/select style, table style, modal style, pagination style, dropdown style, and feedback components. For empty admin projects with no stack or UI-library preference, Naive UI is the default library choice.
- For empty admin projects with no brand color, configure the selected UI library's primary theme color to the default admin blue `#2F63F6`. Do not allow unrelated library defaults, such as Naive UI green, to become the primary action/navigation color.
- If the user explicitly says not to use any UI component library, do not force Naive UI or another library. Keep this layout contract, centralize basic CSS, and build clean native controls/tables/modals with complete states and no scattered one-off styling.
- Do not add a custom color/token/radius/shadow/typography design system unless the user provides one or the existing project already has one.
- Keep custom CSS focused on layout, alignment, spacing between regions, fixed shell behavior, and preventing overflow.
- Use the selected UI library's configured theme primary color for default brand accents. If a brand color is not provided and no UI library exists, use the default admin blue `#2F63F6` as one centralized primary color instead of scattering one-off colors.

## Default Admin Shell

When the user does not explicitly specify another admin framework layout, use this shell for new admin projects.

```text
AppShell
├─ Sidebar
│  ├─ Brand area
│  ├─ Navigation area
│  └─ Account/logout area
├─ Topbar
│  ├─ Left: breadcrumbs/current location
│  └─ Right: notification/global icon actions
└─ Content
```

### Sidebar

- Sidebar top brand area contains logo/avatar mark and product name.
- Sidebar brand area height must align with the Topbar height. If Topbar is 64px, the brand row is 64px; if Topbar is 56px, the brand row is 56px.
- Sidebar middle area owns primary navigation. Navigation data should come from route meta, menu config, or another central source.
- Sidebar bottom area owns account and logout: avatar, user name, secondary identifier such as role/email/account, and logout icon/button.
- Sidebar bottom user avatar background uses the selected UI library's configured theme primary color by default. If there is no UI library, use the app's central primary color; in empty admin projects without a brand color, use default admin blue `#2F63F6`.
- Sidebar owns an independent vertical layout. If navigation exceeds the available sidebar height, only the navigation area scrolls; brand and account/logout areas remain visible.
- Do not place the main account block, user name/email, or logout as primary Topbar content by default.
- Do not create a Footer just to hold account/logout.

### Topbar

- Topbar left contains breadcrumbs/current location.
- Topbar right contains notification bell and other global icon actions.
- Topbar right should not show the primary user identity, account email, or logout control by default. Keep those in the Sidebar bottom account/logout area unless the user explicitly asks for a header account menu or the existing project already has that convention.
- Breadcrumbs should be generated from route meta, route matched records, menu config, or the existing project breadcrumb source.
- Breadcrumbs belong to the shared Topbar/Shell by default, not inside each page file.
- Notification belongs to the shared Topbar/Shell by default, not inside each page file.

### Scroll Model

- Admin shells use a fixed viewport-height layout by default. Scrollable regions are independent: Sidebar navigation scrolls when menu items overflow, and Main content scrolls when page content overflows.
- The shared shell must visually fill the entire browser viewport at every normal admin route. Use an explicit viewport-height contract on the app root or shell, such as `height: 100vh`, `height: 100dvh`, `min-height: 100vh`, `h-screen`, or the project equivalent. Do not rely on content height alone.
- `html`, `body`, the app mount node, and the shared shell must not leave the Sidebar shorter than the viewport. The Sidebar account/logout area should sit at the bottom edge of the viewport when content is short.
- Do not let the whole browser document scroll in a way that moves the Topbar, the entire Sidebar, or both regions together during normal admin page scrolling.
- Use a shell structure where the root app fills the viewport, Sidebar owns its own vertical region, Topbar occupies the top content row, and the main content region is an independent vertical scroll container.
- Sidebar brand and account/logout areas stay fixed inside the sidebar. Only the sidebar navigation area may scroll when navigation items overflow.
- The main content area may scroll vertically without affecting Sidebar navigation scroll position, and Sidebar navigation may scroll without affecting Main content scroll position. Keep scrollbars scoped to these regions unless the existing project has a different central shell rule.
- Avoid global horizontal scrollbars on `html`, `body`, the app root, app shell, or main page. Set min-width/overflow rules so ordinary pages do not push the entire shell sideways.
- Dense regions such as tables may own local horizontal overflow inside their table container when columns exceed available width. That local overflow must not move the Sidebar, Topbar, or whole page.
- At completion, verify that scrolling a long table/list moves only the Main content area, and scrolling a long menu moves only the Sidebar navigation area. Topbar stays in place.

### Content

- Content area uses the page background. Do not wrap the whole content area in a white background panel by default.
- Content should fill available width. Do not leave large unused side gutters in normal CRUD/list pages.
- Content inner horizontal padding defaults to 24px for desktop admin pages unless the existing project has a central shell spacing rule.
- Page background can stay gray/subtle; only components that need a surface, such as tables, forms, panels, and modals, should render white.
- Page title area does not include a subtitle by default. Add a subtitle only when the user explicitly asks or the existing project consistently uses page descriptions.
- When the page title uses the standard dark text treatment and does not conflict with the current theme background, `.page-title` should use color `#13121A`, font size `16px`, and font weight `700`.

## Fixed Default CRUD List Layout

This is the fixed default layout for admin CRUD/list/management pages and must be used for every generated CRUD/list/management page. Override it only when the user explicitly asks for a different layout or an existing project already has a consistent reusable CRUD layout. A one-off generated page is not a valid override.

Before completion, verify the generated CRUD page against this order exactly:

1. Shared app shell owns sidebar/topbar/breadcrumb/navigation.
2. PageHeader has title on the left and page-level actions on the right.
3. Filter toolbar keeps visible filters, Search, Reset, and Advanced on one desktop row.
4. Advanced filters open a bounded modal/dialog, not inline rows.
5. Applied filters render as closable tags below the toolbar when active.
6. Table toolbar includes a real `Columns` control.
7. Table uses readable column widths and local horizontal scroll when dense.
8. Row actions stay in the right Actions column.
9. Pagination is attached to the table area and aligned bottom-right.

If any item is missing, the CRUD page is incomplete. Fix the page or stop with the concrete blocker; do not trade the item for another layout pattern.

```text
CRUD Page
├─ PageHeader
│  ├─ Left: page title
│  └─ Right: page-level actions
├─ Toolbar
│  ├─ First row: visible search/filter controls + reset + advanced trigger left, table tools right
│  └─ Second row: applied filter tags, left aligned, only when filters/query conditions are active
├─ Table surface
│  ├─ Table header
│  ├─ Table rows
│  └─ Row actions
└─ Pagination
```

### Page Header

- Left side: page title only by default.
- The default `.page-title` style is `color: #13121A; font-size: 16px; font-weight: 700;` when dark text is readable against the page/header background.
- Right side: page-level actions.
- `Create` / `Add` is the primary page action and uses the selected UI library's primary button variant by default. In Naive UI, this is `n-button type="primary"`.
- `Import`, `Export`, `Batch Export`, template download, and other page-level bulk/file actions belong with the PageHeader action group, next to `Create`.
- Page-level actions use the selected UI library's primary button variant by default, including `Create`, `Import`, `Export`, `Batch Export`, and template download. In Naive UI, these map to `n-button type="primary"`.
- All page-level actions must render in one horizontal action group on the PageHeader right side at desktop widths. Do not split `Import`, `Export`, `Batch Export`, template download, and `Create` across multiple vertical positions, absolute-positioned clusters, or separate rows.
- The PageHeader uses a single flex/grid row by default: title left, action group right, aligned center. If there are too many page actions for one line, collapse lower-priority actions into an overflow/menu; do not scatter buttons around the page.
- Do not place `Import`, `Export`, or `Batch Export` in the filter toolbar by default.
- Do not add a subtitle under the title by default.
- Do not use result counts, mock/source labels, helper text, or page descriptions as a subtitle under the page title. Text such as `4 results`, `Mock data source`, or `Manage ...` belongs in the table area, status area, or nowhere by default.

### Toolbar

- Left side: first-row search/filter controls.
- Right side: table tools, especially `Columns`.
- The first-row search/filter area must keep visible controls, `Reset`, and the advanced trigger on one line at common desktop widths, including 1366px and 1400px browser widths. Do not let `Reset` or `Advanced` wrap to a second row in this range.
- First-row inputs, selects, date pickers, and action buttons must have stable sizing. Do not use auto-sized grid columns that can collapse `Select`/date controls into only their suffix icon or separator before `Search`; give compact filters explicit width/min-width/flex-basis and keep an `8px` to `12px` visible gap between controls.
- The default visible filter count is not fixed. Choose the visible controls by available width: keyword search first, then the highest-frequency one or two compact filters. Put lower-priority filters, wide date ranges, amount ranges, owner/channel fields, and similar controls into the advanced filter modal when they would cause wrapping.
- All applied search conditions render in a second toolbar row below the controls and above the table status/results area. Use closable tag/chip elements in a flex row, left aligned, with `8px` gap and wrapping when needed. This includes local input/select/date/advanced filters and route query filters applied from links such as detail related-summary cards or tag cards.
- Closing an applied-filter tag clears that exact condition, updates the route query when the condition came from URL params, resets pagination as needed, and refreshes/reloads the list through the normal list API/filter flow.
- CRUD list pages must support filter query parameters in the route. When a list opens at a URL such as `/orders?customerId=123` or `/shipments?tag=Priority&objectType=shipment`, the query params automatically apply to list filtering and appear as applied-filter tags on initial render and browser refresh.
- Query params used only for pagination/sorting, such as `page`, `pageSize`, `sort`, `order`, `sortBy`, and `sortOrder`, do not need applied-filter tags unless the project explicitly treats them as visible filters.
- `Columns` stays in the toolbar and uses the selected UI library's outlined/ghost primary variant by default. In Naive UI, this maps to `n-button type="primary" ghost`. A neutral/default/secondary `Columns` button is invalid for the fixed default CRUD layout unless the existing project's `secondary` table-tool variant is visibly the same as primary ghost/outline.
- A Naive UI `Columns` trigger implemented as `secondary`, default, or gray is invalid. Use `type="primary" ghost` on the actual visible trigger, including when the trigger lives inside a shared `ColumnSettings` component.
- `Reset` is required whenever the page has any search/filter control. It is a filter action and uses an icon + text button style consistent with the selected UI library.
- Do not generate a Refresh button by default. Add refresh only when the user explicitly requests it or the existing project has a standard refresh pattern.

### Advanced Filters

- If search conditions exceed what fits cleanly in one row, show only the highest-priority controls that keep `Reset` and the advanced trigger on the same row. Do not show four filters by default when that causes action wrapping at 1366px or 1400px widths.
- Provide an icon + text trigger such as `Advanced` / `More filters` / `Expand` next to `Reset` whenever hidden/advanced filters exist. Do not omit this trigger while rendering hidden filters, more than the visible first-row capacity, or fields marked as advanced in a spec.
- Clicking the advanced trigger opens a small modal/dialog containing all search conditions.
- Advanced filter modal layout: one search condition per row by default.
- Advanced filter modal has confirm/cancel actions. Filter values apply after confirm.
- After confirming advanced filters, display active advanced conditions in the applied-filter tag row using the same closable-tag behavior as basic and route-query filters.
- Do not render expanded advanced filters as an ugly second/third inline row by default.

### Table And Pagination

- Table/form/panel surfaces are white; the page content background itself is not white.
- The table should fill the available content width.
- Standard CRUD tables do not use zebra/striped rows by default. Use plain rows with normal row dividers and hover/selected states from the selected UI library or existing project.
- Do not add column sorting by default. A column is sortable only when the user request, structured CRUD spec, API contract, or existing project pattern explicitly marks that field/table as sortable.
- Row actions stay in the right-side Actions column.
- The Actions column should be fixed/sticky on the right when the table scrolls horizontally, using the selected table component's fixed-column support or equivalent CSS. This keeps row operations visible while dense data columns scroll.
- Do not add a visible `Detail` row action by default when the identity column already links to the detail page. Use the configured identity/link column, such as order number, customer name, or shipment number, as the default detail navigation affordance.
- Avoid doubled outer borders. If the table sits inside a bordered table surface/card, the inner table must not add another full outer border. Prefer one outer border on the surface plus internal header/row dividers. For Naive UI, this usually means the table container owns the border and the inner `n-data-table`/table uses `bordered=false` or equivalent CSS so there is no second table outline.
- Pagination is visually attached to the table area and aligned to the bottom right. Avoid a double-line seam between the final table row and `.pagination-row`: if table body cells already have a bottom divider, do not add another `border-top` on the pagination row.
- Let the table own horizontal overflow if columns exceed available width; do not make the whole page scroll horizontally.
- When data columns plus the Actions column do not fit, use table-local horizontal scrolling instead of squeezing columns. The scroll container should be the table viewport/body region inside the table surface, for example a wrapper with `overflow-x: auto` or the selected UI library's horizontal-scroll API.
- The rendered table should have a practical minimum width derived from its columns, such as explicit column widths/min-widths, `min-width`, or the UI library's equivalent table width setting. Do not rely on auto layout to shrink every column into unreadable fragments.
- Pagination and table toolbar remain attached to the table surface and should not horizontally scroll with the data body unless the existing table component requires it. The app shell, Sidebar, Topbar, and main page must not gain a horizontal scrollbar.
- Table columns must remain readable at common desktop widths. If columns exceed available space, keep overflow local to the table container, set practical column widths/min-widths, and preserve the full Actions column. Do not clip headers such as `Updated At` into `Upd.`, clip the column before Actions, or hide action buttons because the table is squeezed.
- Prefer explicit table column metadata for dense CRUD tables: identity/link columns, tag/status columns, numeric columns, datetime columns, and action columns should have sensible widths or min-widths. The action column should be right aligned, fixed/sticky right when horizontal scrolling is enabled, and wide enough for the configured row actions.
- Do not solve dense table width by shrinking every cell until labels, badges, buttons, or timestamps become unreadable.

## Modal / Drawer / Page Defaults

- Standard CRUD create/edit uses a normal modal by default, not a drawer.
- Modal visual styling follows the selected UI library defaults unless the project or user provides a custom spec.
- Do not make ordinary CRUD modals full-width on desktop. Ordinary create/edit modal content should be bounded by an explicit library-supported width or max-width and should not visually span the desktop viewport.
- Default modal sizing: roughly 400px for confirmation dialogs, roughly 520px for lightweight create/edit forms, and roughly 720px for larger create/edit/detail-light forms. Wider modals require explicit user request, existing project precedent, or a clearly justified dense form.
- Treat `width: 100%`, `width: 100vw`, `max-width: none`, or a modal content box that occupies most of a desktop viewport as invalid for standard CRUD create/edit.
- Many UI libraries render modals through a portal/teleport/append-to-body mechanism. When sizing a modal, use the UI library's actual content style/prop/class hook rather than relying only on a scoped class on the page component. Verify the resolved DOM/content box after opening the modal.
- If a form is too complex for a normal modal, use drawer/page only when requested or when the existing project has that pattern.
