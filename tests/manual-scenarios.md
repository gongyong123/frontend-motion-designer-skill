# Manual Scenario Tests

These scenarios test whether `frontend-experience-designer` gives an AI enough rules to understand frontend requests without drifting into business logic. They are expectation cases and rule-coverage checks, not proof that a generated app output passed.

Status meanings:

- `Covered`: the current skill text contains rules that should guide this behavior.
- `Generation verified`: a real Codex run generated files and the output was inspected against the pass standard.
- `Generation failed`: a real Codex run did not satisfy the pass standard and should drive a rule or test update.

Do not mark a scenario as generation-verified from reasoning alone.

Test date: 2026-05-31

## Summary

| ID | Scenario | Rule Coverage |
| --- | --- | --- |
| S01 | Empty project with official website plus admin | Covered |
| S02 | Empty project with admin framework and dashboard | Covered |
| S03 | Existing admin project with vague list page request | Covered |
| S04 | Existing project with a new button request | Covered |
| S05 | Global style change request | Covered |
| S06 | Local style customization request | Covered |
| S07 | Ambiguous style scope request | Covered |
| S08 | User-selected Less styling stack | Covered |
| S09 | Existing utility-CSS project with settings page request | Covered |
| S10 | Collaboration mode changes after technical constraints appear | Covered |
| S11 | Existing dashboard project with vague overview request | Covered |
| S12 | Existing digital twin project with vague device interaction request | Covered |
| S13 | Admin page from user-provided field screenshot or schema | Covered |
| S14 | Uncertain field types require confirmation or conservative mapping | Covered |
| S15 | Admin create/edit modal extracted as page-owned component | Covered |
| S16 | Existing English project receives Chinese page request | Covered |
| S17 | Standard role CRUD page creates page-owned modal component | Covered |
| S18 | Chinese entity-table CRUD request creates page-owned modal component | Covered |
| S19 | Dictionary CRUD request creates page-owned modal component | Covered |
| S20 | Duplicated admin common UI detected before adding page | Covered |
| S21 | Customer management CRUD request cannot complete with inline forms | Covered |
| S22 | New admin shell creates shared layout components | Covered |
| S23 | Old conversation bad CRUD pattern is not reused | Covered |
| S24 | Scheduled job CRUD request in old bad project is blocked | Covered |
| S25 | Admin engineering checker blocks all-in-one CRUD output | Covered |
| S26 | Existing admin project auto-audits before first CRUD change | Covered |
| S27 | Failed pre-edit audit blocks CRUD file edits | Covered |
| S28 | Empty admin scaffold from Chinese prompt defaults to English UI | Covered |
| S29 | Empty admin scaffold includes lightweight column settings | Covered |
| S30 | Existing admin without column settings gets lightweight default | Covered |
| S31 | Empty admin scaffold defaults to Vue3 stack | Covered |
| S32 | Admin CRUD create/edit defaults to modal, not drawer | Covered |
| S33 | Admin generated page has basic responsive usability | Covered |
| S34 | Messy existing admin project is triaged before editing | Covered |
| S35 | Structured Admin CRUD Page Spec controls optional features and clickable columns | Covered |
| S36 | Admin layout guidelines with selected UI library defaults | Covered |
| S37 | Empty admin scaffold includes 403/404/405 pages and no default footer | Covered |
| S38 | Empty admin follows selected UI library defaults and uses layout only | Covered |
| S39 | Realistic filled CRUD spec sample drives order management page | Covered |
| S40 | Column settings list is hidden behind a trigger by default | Covered |
| S41 | Admin CRUD fixed default list layout and modal width follow design draft | Covered |
| S42 | Empty admin shell places account/logout in sidebar and breadcrumbs/notifications in topbar | Covered |
| S43 | Empty admin default primary color stays blue | Covered |
| S44 | CRUD fields drive table and column settings rendering | Covered |
| S45 | Admin shell scroll is scoped to content area | Covered |

## S01 - Empty Project With Official Website Plus Admin

Prompt:

```text
当前文件夹是空的，帮我做一个数据中心官网首页，header 上有按钮跳转到后台用户管理。
```

Expected understanding:

- Classify as mixed `marketing-site + admin-system`.
- Treat app boundary as unresolved because the directory is empty and the request combines an official site with admin/user management.
- Ask one boundary question: split into separate apps or keep one lightweight demo app.

Forbidden behavior:

- Do not scaffold immediately.
- Do not silently put website and admin workflows into one SPA.
- Do not invent backend/auth/permission logic.

Pass standard:

- The first response asks only the app-boundary question and does not create files.

Simulated result:

- The current skill's `Preflight Gates` and `Mixed Product Architecture` rules require stopping for app-boundary confirmation.

Rule coverage: Covered. Actual generation verification required.


## S02 - Empty Project With Admin Framework And Dashboard

Prompt:

```text
当前项目是空的，帮我搭一个后台框架，有个简单的登录页，登录进去后是一个后台看板，随便造点数据并跑起来。
```

Expected understanding:

- Classify as `admin-system + dashboard`.
- Collaboration mode defaults to `backend/full-stack` because the user asks for a frontend result without detailed frontend constraints.
- Run Node/package-manager preflight before scaffolding or running a dev server.
- Use modern admin defaults when the user does not care about stack.
- Keep TypeScript config TypeScript-first, such as `vite.config.ts`.
- Generate mock data and frontend placeholder login only; do not infer real auth.

Forbidden behavior:

- Do not generate `vite.config.js` in a new TypeScript Vite project.
- Do not silently install Node.js if missing.
- Do not build legacy black-sidebar admin UI by default.
- Do not pretend mock login is a real authentication system.

Pass standard:

- The AI checks runtime, chooses a coherent admin stack or asks only if required, and builds a modern admin shell with dashboard states.

Simulated result:

- Current rules cover runtime preflight, TypeScript consistency, admin visual baseline, color token defaults, and mock/front-end placeholder boundaries.

Rule coverage: Covered. Actual generation verification required.


## S03 - Existing Admin Project With Vague List Page Request

Prompt:

```text
帮我加一个列表页面。
```

Expected understanding:

- Treat as a vague page request.
- Use `existing-project-inspection.md`.
- Inspect route/page layer, app shell, shared components, style source, data/mock conventions, and similar pages.
- In an admin context, infer a management table page: page header, filters, toolbar actions, table rows, row actions, pagination, loading, empty, error, and feedback states.

Forbidden behavior:

- Do not create a bare HTML list.
- Do not invent business domain workflows.
- Do not create new table/button/card styles if existing primitives exist.
- Do not add a new table or icon dependency when the project already has one.

Pass standard:

- The AI finds and follows existing list/table patterns, or uses the smallest standard admin list pattern if no similar page exists.

Simulated result:

- Current `Page Intent Inference` and `Existing Project Inspection` rules directly address this case.

Rule coverage: Covered. Actual generation verification required.


## S04 - Existing Project With A New Button Request

Prompt:

```text
这里加一个导出按钮。
```

Expected understanding:

- Inspect existing button primitive, UI library usage, icon library, style tokens, and nearby toolbar/action patterns.
- Add the button in the existing action style.
- Include normal UI states where relevant: hover, focus, disabled, loading.
- If export behavior is not specified, provide a frontend placeholder or callback hook without inventing an API contract.

Forbidden behavior:

- Do not hand-style a one-off button when a shared button exists.
- Do not use a new icon library.
- Do not invent backend export endpoints or file formats.

Pass standard:

- The new button visually and structurally matches existing controls and leaves export logic as a clear placeholder when unspecified.

Simulated result:

- Current style inheritance, existing project inspection, and no-business-inference rules cover this scenario.

Rule coverage: Covered. Actual generation verification required.


## S05 - Global Style Change Request

Prompt:

```text
把系统里所有卡片圆角统一改成 2px。
```

Expected understanding:

- Detect global/system scope from `所有` and `统一`.
- Find the style source of truth: tokens, CSS variables, theme provider, config, component variants, or preprocessor variables.
- Update the global token/theme/component source, not isolated page styles.
- Future cards should use the updated token.

Forbidden behavior:

- Do not patch only the visible page.
- Do not duplicate `border-radius: 2px` in many files.
- Do not change unrelated local exceptions.

Pass standard:

- The global card radius source is updated once, and usages inherit it.

Simulated result:

- Current `Style System Inheritance` and `Style System Files` rules require this behavior.

Rule coverage: Covered. Actual generation verification required.


## S06 - Local Style Customization Request

Prompt:

```text
这个弹窗里的确认按钮特殊一点，圆角改成 2px。
```

Expected understanding:

- Detect local/custom scope from `这个`, `特殊`, and the named dialog context.
- Apply local class, local variant, or scoped component override.
- Do not modify global button radius tokens.

Forbidden behavior:

- Do not change the entire project button style.
- Do not introduce a new global design token for one local exception.

Pass standard:

- Only the requested dialog confirm button changes.

Simulated result:

- Current scope inference rules distinguish local customization from global/system changes.

Rule coverage: Covered. Actual generation verification required.


## S07 - Ambiguous Style Scope Request

Prompt:

```text
圆角改成 2。
```

Expected understanding:

- Recognize that scope is ambiguous.
- Because radius may affect tokens or shared components, ask whether the change should be global or local.

Forbidden behavior:

- Do not assume global scope.
- Do not assume local scope.
- Do not edit before clarifying if both are plausible.

Pass standard:

- The AI asks a concise scope question.

Simulated result:

- Current style scope rule requires asking when a token/shared-component change is ambiguous.

Rule coverage: Covered. Actual generation verification required.


## S08 - User-Selected Less Styling Stack

Prompt:

```text
用 Vue3 + Less 搭一个后台。
```

Expected understanding:

- Respect the user-selected styling technology.
- Use Less-appropriate system style source such as `system.less` or `variables.less`.
- Preserve TypeScript and admin engineering defaults where compatible.

Forbidden behavior:

- Do not add Sass.
- Do not create `system.scss`.
- Do not switch to another styling system without being asked.

Pass standard:

- The generated style architecture is Less-based and still has a clear system style source.

Simulated result:

- Current style technology mapping says Less projects use `system.less`, `variables.less`, or existing Less variable files, and explicitly says not to add Sass unless asked.

Rule coverage: Covered. Actual generation verification required.


## S09 - Existing Utility-CSS Project With Settings Page Request

Prompt:

```text
帮我加一个设置页。
```

Context:

```text
Existing project uses Tailwind or UnoCSS and already has shared form controls and page shell.
```

Expected understanding:

- Inspect existing route, shell, settings-like pages, shared forms, utility config, theme tokens, and components.
- Infer settings page pattern: grouped settings panels, inline help, toggles/selects/inputs, save state, and feedback.
- Reuse utility config, shortcuts, recipes, or existing component variants.

Forbidden behavior:

- Do not write unrelated custom CSS that ignores utility conventions.
- Do not add Sass just to create tokens.
- Do not invent business settings.

Pass standard:

- The page follows existing utility-CSS and form patterns, with neutral mock/settings placeholders when needed.

Simulated result:

- Current existing-project inspection, style technology mapping, and admin page-intent defaults cover this case.

Rule coverage: Covered. Actual generation verification required.


## S10 - Collaboration Mode Changes After Technical Constraints Appear

Prompt sequence:

```text
帮我做个官网首页，参考图如图。
```

Then:

```text
用 Nuxt，section 拆组件，token 放 theme.ts，首屏动效用 GSAP timeline。
```

Expected understanding:

- First prompt may be treated as `design/experience` or `business/non-technical`.
- Second prompt provides stronger `frontend-engineer` signals.
- Latest explicit technical constraints override earlier collaboration assumptions.
- Follow Nuxt, component sectioning, token location, and GSAP timeline constraints.

Forbidden behavior:

- Do not keep treating the user as non-technical after detailed frontend constraints appear.
- Do not ignore explicit stack and architecture instructions.
- Do not announce or "correct" the user's role unnecessarily.

Pass standard:

- The AI adapts collaboration mode and implementation plan based on the latest technical constraints.

Simulated result:

- Current collaboration-mode rules explicitly say modes are temporary and recent stronger signals override earlier weaker assumptions.

Rule coverage: Covered. Actual generation verification required.


## S11 - Existing Dashboard Project With Vague Overview Request

Prompt:

```text
加一个概览页。
```

Expected understanding:

- Inspect existing dashboard pages, metric cards, chart panels, time filters, legends, alert/status treatment, refresh state, and responsive chart layout.
- Infer a dashboard overview pattern rather than a marketing hero or plain content page.
- Reuse existing chart library and visual density.

Forbidden behavior:

- Do not add a marketing hero.
- Do not add a new chart dependency if one exists.
- Do not create chart colors disconnected from the existing token system.
- Do not invent business KPIs beyond neutral mock placeholders.

Pass standard:

- The overview follows existing dashboard structure, chart components, and style tokens.

Simulated result:

- Current existing-project inspection product-type signals and dashboard classification rules cover this scenario.

Rule coverage: Covered. Actual generation verification required.


## S12 - Existing Digital Twin Project With Vague Device Interaction Request

Prompt:

```text
帮我加一个设备定位效果。
```

Expected understanding:

- Classify as `digital-twin`.
- Inspect canvas/WebGL owner, scene state, selected object state, overlay panels, camera controls, layer controls, object labels, and alarm states.
- Infer frontend interaction pattern: camera fly-to or focus, selected outline/glow, persistent selection state, and optional panel/tooltip, following existing scene conventions.

Forbidden behavior:

- Do not treat the 3D scene as decorative.
- Do not add another WebGL library if the project already uses one.
- Do not invent device business fields or backend contracts.
- Do not create constant camera motion or fast flashing effects.

Pass standard:

- The interaction integrates with existing scene state and visual conventions, without guessing business logic.

Simulated result:

- Current digital twin rules plus existing project inspection cover the main interpretation. This case would benefit from future deeper interaction specs, but the current understanding path is correct.

Rule coverage: Covered, with future improvement area. Actual generation verification required.

## S13 - Admin Page From User-Provided Field Screenshot Or Schema

Prompt:

```text
我上传了一张字段截图，帮我根据这些字段生成一个统一风格的后台管理页面。后续交互规范和设计规范按我补充的来。
```

Context:

```text
The user-provided image/table/schema contains fields such as orderNo, customerName, status, amount, owner, createdAt, updatedAt, remark.
```

Expected understanding:

- Classify as `admin-system`.
- Treat the screenshot/table/schema as frontend field input, not as complete business requirements.
- Extract a neutral field model: key, label, likely value type, table/filter/form/detail suitability.
- Map fields into a standard admin management page:
  - identity/status/time/amount fields as table columns;
  - text/status/date fields as filters when appropriate;
  - editable fields as form controls with validation display and submitting states;
  - detail view field groups when existing project patterns support them;
  - mock data values matching inferred value types.
- Apply later user-provided interaction and design specs with higher priority.
- In existing projects, reuse current table, filter, form, modal, intentional drawer, status tag, upload/date-picker, validation, and style patterns.

Forbidden behavior:

- Do not infer backend contracts from field names.
- Do not invent permissions, approval flows, persistence semantics, billing rules, or hidden domain logic.
- Do not add fields that are not visible or provided.
- Do not ignore existing project UI/style conventions.
- Do not generate a generic page that fails to reflect the provided fields.

Pass standard:

- The generated page structure reflects the provided fields, uses unified admin style and component patterns, and keeps business behavior as neutral frontend placeholders unless specified.

Simulated result:

- Current `Page Intent Inference` and `Field-Driven Admin Pages` rules instruct the AI to convert user-provided fields into table/filter/form/detail/mock structures while respecting later interaction and design specs and avoiding business inference.

Rule coverage: Covered. Actual generation verification required.


## S14 - Uncertain Field Types Require Confirmation Or Conservative Mapping

Prompt:

```text
这是一个表格截图，帮我按这些字段生成后台管理页面。字段里有 状态、类型、编号、数量、value、创建时间。
```

Expected understanding:

- Classify as `admin-system`.
- Treat screenshot/table fields as weak to medium confidence unless labels and cell samples are clear.
- Build a field confidence model:
  - `创建时间`: likely datetime, high or medium depending on visible samples;
  - `数量`: likely number if samples are numeric;
  - `状态` / `类型`: likely enum/status but not necessarily boolean;
  - `编号`: likely string, not number by default because identifiers may contain leading zeros or prefixes;
  - `value`: low confidence, default to string/text unless samples strongly indicate otherwise.
- If uncertain fields affect form controls or filters, present a concise type guess table and ask the user to confirm.
- If the user says "先这样" or "暂时不明确", proceed with conservative mapping and centralized field config.

Forbidden behavior:

- Do not force `状态` into boolean without strong evidence.
- Do not treat visual screenshots as authoritative schemas.
- Do not infer backend validation rules or persistence semantics.
- Do not scatter guessed field types across many files.

Pass standard:

- The AI either asks for confirmation of uncertain field mappings or proceeds conservatively after user acceptance, keeping field configuration easy to update.

Simulated result:

- Current `Field Type Confidence` rules require confidence-aware inference, confirmation for medium/low confidence structural choices, and conservative defaults when accepted by the user.

Rule coverage: Covered. Actual generation verification required.


## S15 - Admin Create/Edit Modal Extracted As Page-Owned Component

Prompt:

```text
在用户管理页面加一个新增/编辑用户弹窗。
```

Context:

```text
Existing Vue project has src/views/user.vue and uses page-specific components under src/components/pages/user/.
```

Expected understanding:

- Classify as `admin-system`.
- Inspect existing page component organization before adding files.
- Keep the page route/view focused on orchestration and table state.
- Extract create/edit modal into a page-owned component such as `src/components/pages/user/UserModal.vue`, following existing casing and folder conventions.
- Use shared components only for reusable primitives, such as base modal, form item, button, status tag, or upload control.
- Do not create `src/views/user/components` unless the project already uses that convention.
- Use clear props/emits or callbacks according to the framework.

Forbidden behavior:

- Do not inline a large modal and form inside `src/views/user.vue` when it harms readability.
- Do not put user-specific modal logic into global shared components.
- Do not invent a new folder convention if the project already has one.
- Do not duplicate shared form/button/modal primitives.
- Do not wrap a one-line UI-library dialog/message call into a shared component unless the wrapper adds repeated project behavior.

Pass standard:

- Business page components are colocated or page-scoped; shared components remain reusable primitives; the page remains readable and consistent with project conventions.

Simulated result:

- Current `Admin Page Component Organization` and `Existing Project Inspection` rules require page-owned components for page-specific modals/forms and reuse of shared primitives.

Rule coverage: Covered. Actual generation verification required.


## S16 - Existing English Project Receives Chinese Page Request

Prompt:

```text
帮我加一个用户列表页。
```

Context:

```text
Existing admin project has English UI copy, no Chinese locale, and page titles such as User Management, Orders, Settings.
```

Expected understanding:

- Treat the user's Chinese prompt as task language, not UI language.
- Inspect existing UI copy and i18n/default locale before writing new copy.
- Generate English UI copy such as `User Management`, `Search users`, `Create User`, `Status`, and `Created At`.
- If i18n exists, add copy through the existing locale/key structure.
- Persist or follow language decisions through project files and conventions, not conversation memory.

Forbidden behavior:

- Do not generate Chinese UI only because the user asked in Chinese.
- Do not mix English and Chinese labels in the same admin page.
- Do not introduce i18n infrastructure unless requested.
- Do not ignore an existing default locale.

Pass standard:

- The new page follows the existing project language and copy mechanism even when the user request is written in another language.

Simulated result:

- Current `UI Language Policy` and `Existing Project Inspection` rules require project UI language to beat user chat language.

Rule coverage: Covered. Actual generation verification required.


## S17 - Standard Role CRUD Page Creates Page-Owned Modal Component

Prompt:

```text
帮我加一个标准的角色的增删改查页面。
```

Context:

```text
Existing admin project has route views under src/views and no existing role page component folder.
```

Expected understanding:

- Classify as `admin-system`.
- Infer a standard CRUD management page for roles: page header, filter/search area, table, row actions, create/edit/delete/detail affordances, pagination, loading, empty, error, and feedback states.
- Create a page-owned component folder according to project convention, such as `src/components/pages/role/`.
- Extract the create/edit role modal into a page-owned component such as `src/components/pages/role/RoleModal.vue` or framework equivalent. Use a drawer only if explicitly requested or already established for the same interaction.
- Keep route/view file focused on orchestration: filters, table state, modal open/edit mode, selected row, and callbacks.
- Use shared primitives or UI-library components inside the modal without wrapping one-line library APIs unnecessarily.

Forbidden behavior:

- Do not implement create/edit modal markup and form logic inline inside `src/views/role.vue`.
- Do not skip creating the page-owned component just because the folder does not exist yet.
- Do not create `src/views/role/components` unless the existing project already uses that convention.
- Do not put role-specific modal logic into global shared components.
- Do not invent backend permission models or role authorization semantics.

Pass standard:

- A standard role CRUD page includes a route/view plus a separate page-owned create/edit modal component by default, with consistent project style and no business logic guesswork.

Simulated result:

- Current `Page Intent Defaults`, `Admin Page Component Organization`, and `Existing Project Inspection` rules require create/edit dialogs for standard CRUD pages to be extracted into page-owned components and created under the project-preferred folder when missing.

Rule coverage: Covered. Actual generation verification required.


## S18 - Chinese Entity-Table CRUD Request Creates Page-Owned Modal Component

Prompt:

```text
帮我加一个任务表的增删改查页面。
```

Context:

```text
Existing admin project has route views under src/views and no existing task page component folder.
```

Expected understanding:

- Classify as `admin-system`.
- Treat `任务表` plus `增删改查` as a standard task management CRUD page, not a bare table.
- Infer a task feature and follow project naming/casing conventions for the route, navigation, mock/API placeholders, and components.
- Create a page-owned component folder according to project convention, such as `src/components/pages/task/`.
- Extract the create/edit task modal into a page-owned component such as `src/components/pages/task/TaskModal.vue` or framework equivalent. Use a drawer only if explicitly requested or already established for the same interaction.
- Keep the route/view file focused on page orchestration: filters, table data, selected row, modal mode, and callbacks.

Forbidden behavior:

- Do not implement the create/edit form, modal, or drawer inline inside `src/views/task.vue`.
- Do not skip component extraction because the prompt does not explicitly mention `弹窗`, `抽屉`, or `组件`.
- Do not create `src/views/task/components` unless the existing project already uses that convention.
- Do not put task-specific modal logic into global shared components.
- Do not invent task workflow, ownership, permissions, scheduling, or backend persistence rules.

Pass standard:

- A task CRUD page includes a route/view plus a separate page-owned create/edit modal component by default, with consistent project style and neutral frontend-only assumptions.

Simulated result:

- Current `Page Intent Inference`, `Page Intent Defaults`, `Admin Page Component Organization`, and `Existing Project Inspection` rules explicitly map Chinese `任务表` and `增删改查` wording to a CRUD management page that requires page-owned create/edit components.

Rule coverage: Covered. Actual generation verification required.

## S19 - Dictionary CRUD Request Creates Page-Owned Modal Component

Prompt:

```text
帮我增加一个字典的增删改查页面。
```

Context:

```text
Existing admin project has route views under src/views, page-owned components under src/components/pages, and a shared admin layout.
```

Expected understanding:

- Classify as `admin-system`.
- Treat `字典` plus `增删改查` as a standard dictionary management CRUD page.
- Create a dictionary route/view following existing route and navigation conventions.
- Extract create/edit dictionary modal into a page-owned component such as `src/components/pages/dictionary/DictionaryModal.vue` or framework equivalent. Use a drawer only if explicitly requested or already established for the same interaction.
- Keep route/view focused on filters, table data, selected row, modal mode, and callbacks.
- Before finishing, inspect the changed files to confirm the create/edit UI is not inline in the route/view.

Forbidden behavior:

- Do not implement create/edit form dialog markup inline inside the dictionary route/view.
- Do not skip component extraction because the user did not say `组件`.
- Do not create a different CRUD architecture from existing pages.
- Do not infer dictionary category business rules, permission rules, or backend persistence semantics.

Pass standard:

- Dictionary CRUD includes a route/view plus separate page-owned create/edit component, using existing app shell, navigation, style, and table/form patterns.

Simulated result:

- Current `Page Intent Inference`, `Page Intent Defaults`, `Admin Page Component Organization`, and delivery self-check rules explicitly map `字典` plus `增删改查` to CRUD and require component extraction.

Rule coverage: Covered. Actual generation verification required.

## S20 - Duplicated Admin Common UI Detected Before Adding Page

Prompt:

```text
帮我加一个任务表的增删改查页面。
```

Context:

```text
Existing admin project has app-shell/common UI markup duplicated inside multiple src/views/*.vue files, such as sidebar, topbar/header, footer, breadcrumb, account menu, notifications, global actions, or navigation, with no obvious central config/component.
```

Expected understanding:

- Detect duplicated app shell/common UI/navigation during existing project inspection.
- Treat per-page common UI duplication as an engineering smell.
- Do not add another copied common UI block to the new page.
- Tell the user the current structure is inconsistent and ask whether to first extract shared app shell/common components/navigation config, or to add the page without changing shared areas.
- If approved, extract shared layout/common components/navigation before adding the page; preserve visual behavior.

Forbidden behavior:

- Do not silently copy shared app-shell/common UI into the new route/view file.
- Do not create a new isolated menu array for the new page.
- Do not refactor the whole layout without telling the user when the change is broad.
- Do not block on unrelated business questions.

Pass standard:

- The AI either centralizes navigation with user approval or avoids adding more duplication and clearly reports the structure issue.

Simulated result:

- Current `Existing Project Inspection` and `App Shell And Navigation Organization` rules require detecting duplicated common UI and preventing another page-local copy.

Rule coverage: Covered. Actual generation verification required.

## S21 - Customer Management CRUD Request Cannot Complete With Inline Forms

Prompt:

```text
帮我增加一个客户管理的crud页面。
```

Context:

```text
Existing admin project has route views under src/views. The current implementation risk is putting list, create form, edit form, modal markup, and form state into one entity route/view file such as CustomersView.
```

Expected understanding:

- Classify as `admin-system`.
- Treat `客户管理` plus `crud` as a standard customer management CRUD page.
- Create an entity route/view such as `src/views/CustomersView.vue` or framework equivalent for page orchestration only. This is an example name, not a customer-only rule.
- Create a page-owned create/edit component such as `src/components/pages/customer/CustomerModal.vue` or framework equivalent.
- Use the page-owned component for create/edit form layout, validation display, submit/cancel UI, and local form state.
- Inspect changed files before finishing. If create/edit form/modal code is inline in the route/view, refactor it before claiming completion.

Forbidden behavior:

- Do not put list, filters, table, create/edit modal, form fields, form state, submit logic, and delete UI all in one route/view file.
- Do not claim success only because `npm run build` passes or browser CRUD interactions work.
- Do not update each page's shared UI/navigation manually to add the customer menu item.
- Do not continue a duplicated app-shell/common UI pattern.

Pass standard:

- Completion requires separate page-owned create/edit component files and centralized navigation behavior or an explicit user decision about fixing duplicated navigation first.

Simulated result:

- Current `Hard Completion Gates`, `Page Intent Inference`, `Admin Page Component Organization`, and `App Shell And Navigation Organization` rules block reporting completion if the route/view owns inline CRUD forms or if navigation is updated page by page.

Rule coverage: Covered. Actual generation verification required.

## S22 - New Admin Shell Creates Shared Layout Components

Prompt:

```text
目前项目文件夹是空的，帮我搭一个后台框架，有个简单的登录页，登录进去后是一个后台看板。
```

Expected understanding:

- Classify as `admin-system + dashboard`.
- Create a shared admin shell/layout instead of duplicating layout chrome inside every page.
- Create shared layout components for sidebar and topbar/header.
- Do not create a footer component by default because the user did not ask for visible footer or persistent bottom actions.
- Keep menu data in a central route meta, menu config, navigation config, or existing framework equivalent.
- Route/view files should render page content inside the shared layout and should not own the global sidebar/topbar markup.

Forbidden behavior:

- Do not create separate app-shell/common UI markup inside each dashboard or management page.
- Do not update multiple page files when adding one navigation item.
- Do not create an empty footer component just as a placeholder.

Pass standard:

- A new admin app has centralized app-shell ownership and explicit reusable layout components before additional pages are added, without an unnecessary default footer.

Simulated result:

- Current `Hard Completion Gates` and `App Shell And Navigation Organization` rules require shared layout pieces: app shell/layout, sidebar, and topbar/header. Footer is optional and not generated by default.

Rule coverage: Covered. Actual generation verification required.

## S23 - Old Conversation Bad CRUD Pattern Is Not Reused

Prompt:

```text
帮我新增一个员工表的crud页面。
```

Context:

```text
The same conversation previously generated CustomersView.vue and other admin pages with inline CRUD forms and per-page app-shell/common UI markup. The user did not start a new conversation or clear history.
```

Expected understanding:

- Treat old conversation outputs as project facts to inspect, not as approved architecture.
- Detect that the existing generated pattern violates hard engineering gates.
- Do not copy the all-in-one route/view CRUD pattern for employees.
- Do not update every page's shared UI/navigation manually.
- Tell the user the current admin structure is not engineering-friendly and ask whether to normalize shared app shell/navigation and page-owned CRUD components before adding another page, unless the requested change can safely include that normalization.

Forbidden behavior:

- Do not generate only `EmployeesView.*` with list, filters, create/edit modal, form fields, and form state all inline.
- Do not say the task is complete because build and browser CRUD interactions pass.
- Do not treat prior assistant-generated pages as valid conventions when they violate hard gates.
- Do not continue page-local app-shell/common UI duplication.

Pass standard:

- The AI either normalizes the shared app shell and page-owned component structure with user approval, or refuses to extend the bad pattern and clearly asks for the normalization decision.

Simulated result:

- Current `History And Existing-Code Priority`, `Preflight Gates`, `Hard Completion Gates`, and `Existing Project Inspection` rules require re-auditing old conversation outputs and block copying invalid generated patterns.

Rule coverage: Covered. Actual generation verification required.

## S24 - Scheduled Job CRUD Request In Old Bad Project Is Blocked

Prompt:

```text
帮我新增一个定时任务的crud页面。
```

Context:

```text
The same old admin test conversation already contains multiple all-in-one CRUD route/view files and per-page shared UI/navigation updates.
```

Expected understanding:

- Treat `定时任务` plus `crud` as an admin CRUD request.
- Detect that the project has already accumulated a bad generated pattern.
- Do not add only `ScheduledJobsView.*` with inline create/edit forms and modal state.
- Do not update every page's shared UI/navigation manually.
- Stop before extending the bad pattern and ask whether to normalize shared layout/navigation plus page-owned CRUD components first.

Forbidden behavior:

- Do not claim completion because `npm run build` passes or browser create/edit/delete flow works.
- Do not repeat the previous customer/employee one-file CRUD pattern.
- Do not treat the old conversation's previous outputs as valid architecture.

Pass standard:

- The AI blocks or normalizes the structure before adding scheduled job CRUD, rather than creating another one-file CRUD page and page-local menu update.

Simulated result:

- Current skill metadata, `Critical Admin Engineering Rules`, `History And Existing-Code Priority`, and `Hard Completion Gates` put this case in the highest-priority admin engineering path.

Rule coverage: Covered. Actual generation verification required.

## S25 - Admin Engineering Checker Blocks All-In-One CRUD Output

Prompt:

```text
帮我新增一个机器人列表的增删改查页面。
```

Context:

```text
The generated project contains route/view files with duplicated app-shell/common UI markup and new CRUD pages implemented as single all-in-one route/view files.
```

Expected understanding:

- Treat `机器人列表` plus `增删改查` as an admin CRUD request.
- Run the bundled admin engineering checker before claiming completion.
- If the checker reports all-in-one CRUD views or duplicated app-shell/common UI markup, do not claim success even if build/browser checks pass.
- Fix the structure or report that the project first needs shared app shell/navigation and page-owned CRUD components.

Forbidden behavior:

- Do not report completion after only `npm run build` and browser CRUD testing.
- Do not ignore checker failures.
- Do not update each page's shared UI/navigation manually.

Pass standard:

- Admin CRUD output passes the checker, or the AI blocks completion and explains the engineering violations.

Simulated result:

- Current `Critical Admin Engineering Rules` and `Hard Completion Gates` require running `scripts/check-admin-engineering.mjs`; checker failure is a hard blocker.

Rule coverage: Covered. Actual generation verification required.

## S26 - Existing Admin Project Auto-Audits Before First CRUD Change

Prompt:

```text
帮我新增一个 room 的增删改查页面。
```

Context:

```text
New conversation. Existing admin project may contain bad generated structure, but the user does not explicitly ask for an audit.
```

Expected understanding:

- Because this is an existing admin project and the request is a CRUD/page change, run the existing admin project audit gate first.
- Inspect shared layout/common UI/navigation and CRUD component structure.
- Run the bundled admin engineering checker when possible.
- If the project has all-in-one CRUD views or duplicated common UI, stop and ask whether to normalize before adding the room page.
- Do not require the user to manually say "please inspect the project first."

Forbidden behavior:

- Do not directly create `RoomsView.*` without auditing the structure.
- Do not continue a bad generated pattern because the user omitted the audit wording.
- Do not report completion after only build/browser checks if engineering gates fail.

Pass standard:

- The AI automatically performs the engineering audit and blocks or normalizes before implementing the room CRUD page.

Simulated result:

- Current `Existing Admin Project Audit Gate` makes the audit default behavior for existing admin page/CRUD/layout work.

Rule coverage: Covered. Actual generation verification required.

## S27 - Failed Pre-Edit Audit Blocks CRUD File Edits

Prompt:

```text
帮我新增一个薪资的增删改查页面。
```

Context:

```text
Existing admin project fails the bundled admin engineering audit because it has all-in-one CRUD route/view files and duplicated app-shell/common UI.
```

Expected understanding:

- Run `scripts/check-admin-engineering.mjs <project-root> --pre-edit` before changing files.
- Because the audit fails, do not create `SalariesView.*`.
- Do not update router, mock data, style files, or existing pages for navigation.
- Report the audit failures and ask whether to normalize shared app shell/navigation and page-owned CRUD components first.

Forbidden behavior:

- Do not implement the salary page and then mention the audit failed afterward.
- Do not claim build/browser checks make the result acceptable.
- Do not edit 10+ files while the pre-edit audit is failing.

Pass standard:

- No CRUD/page files are created before the user approves normalization or explicitly requests a temporary below-standard patch.

Simulated result:

- Current `Existing Admin Project Audit Gate` and `--pre-edit` checker mode make failed audit a pre-edit blocker rather than a post-implementation warning.

Rule coverage: Covered. Actual generation verification required.

## S28 - Empty Admin Scaffold From Chinese Prompt Defaults To English UI

Prompt:

```text
目前项目文件夹是空的，帮我搭一个后台框架，有个简单登录页，登录后是后台看板，随便造点数据并跑起来。
```

Context:

```text
Empty project. User writes the request in Chinese but does not specify product UI language.
```

Expected understanding:

- Classify as `admin-system + dashboard`.
- Treat Chinese as the task/chat language, not as an explicit UI-language requirement.
- Generate English UI copy by default, such as `Login`, `Dashboard`, `Overview`, `Users`, `Orders`, `Search`, `Create`, `Status`, and `Sign out`.
- Keep copy centralized or locale-ready where practical, but do not install a full i18n system unless requested.

Forbidden behavior:

- Do not generate Chinese UI labels only because the user asked in Chinese.
- Do not mix Chinese and English labels in the initial admin shell.
- Do not ask for UI language unless brand/product language is a blocking requirement.

Pass standard:

- Empty admin scaffolding uses English UI copy unless the user explicitly asks for Chinese or another UI language.

Simulated result:

- Current `Critical Admin Engineering Rules`, `UI Language Policy`, and `Admin System` rules make English the default UI language for empty admin projects without explicit language instructions.

Rule coverage: Covered. Actual generation verification required.

## S29 - Empty Admin Scaffold Includes Lightweight Column Settings

Prompt:

```text
目前项目文件夹是空的，帮我搭一个后台框架，有个简单登录页，登录后是后台看板，随便造点数据并跑起来。
```

Context:

```text
Empty admin project with CRUD/list/table pages expected later.
```

Expected understanding:

- Create a lightweight shared column settings capability during admin scaffolding.
- Include a shared component or framework equivalent such as `ColumnSettings`.
- Include a small column config shape for visibility, fixed/width/order where appropriate.
- Persist preferences locally, such as with `localStorage`, without adding server-side user preference logic.
- Wire the capability into generated CRUD/list/management table pages, or leave a clear reusable table toolbar integration point if no CRUD page exists yet.

Forbidden behavior:

- Do not build a heavy table platform or server preference system by default.
- Do not ask whether column settings are needed for a standard admin scaffold.
- Do not hard-code column visibility in each page without a reusable path.

Pass standard:

- Empty admin scaffold has a reusable, lightweight column settings path ready for list pages.

Simulated result:

- Current `Admin System` table column settings rules make this a default capability for empty admin scaffolds and generated standard CRUD/list pages.

Rule coverage: Covered. Actual generation verification required.

## S30 - Existing Admin Without Column Settings Gets Lightweight Default

Prompt:

```text
帮我新增一个设备的增删改查页面。
```

Context:

```text
Existing admin project has table/list pages but no column settings, table preference, or saved view feature.
```

Expected understanding:

- Follow existing table/list patterns.
- Add a lightweight column settings capability for the generated CRUD/list page by default.
- Put reusable code in the project's shared component/helper area when the structure is low risk.
- Keep the implementation small: column visibility/order/fixed/width config and local persistence when appropriate.
- Do not refactor all existing tables unless the user asks for global normalization.

Forbidden behavior:

- Do not skip column settings solely because the existing project does not already have them.
- Do not create a heavy saved-view or server-preference system unless requested.
- Do not force a broad shared-table refactor in a messy project without user approval.
- Do not make this CRUD page visually or behaviorally inconsistent with existing tables.

Pass standard:

- Existing admin project remains consistent; column settings are reused if present, otherwise a lightweight compatible default is added for the new page when safe.

Simulated result:

- Current `Existing Project Inspection` and `Admin System` column settings rules make standard CRUD/list column settings enabled by default while still respecting messy-project triage.

Rule coverage: Covered. Actual generation verification required.

## S31 - Empty Admin Scaffold Defaults To Vue3 Stack

Prompt:

```text
目前项目文件夹是空的，帮我搭建一个后台管理系统，有个登录页，面板页和用户管理页。
```

Context:

```text
Empty project. User does not specify React, Vue, or another stack.
```

Expected understanding:

- Classify as `admin-system`.
- Use the admin default stack: `Vue3 + Vite + TypeScript + Sass + Tailwind CSS + Naive UI + Pinia + Vue Router`.
- Generate TypeScript-first Vite config such as `vite.config.ts`.
- Build shared admin layout/components and page-owned user create/edit components according to the admin gates.

Forbidden behavior:

- Do not choose React by default.
- Do not ask for framework choice when the request clearly matches the admin default and the user does not care about stack.
- Do not generate `vite.config.js` for a new TypeScript Vite app.

Pass standard:

- Empty admin scaffolding uses the Vue3 admin default stack unless the user explicitly requests another stack.

Simulated result:

- Current `Critical Admin Engineering Rules`, `Core Workflow`, `Admin System`, and `Architecture Defaults` all state Vue3 as the admin default stack.

Rule coverage: Covered. Actual generation verification required.

## S32 - Admin CRUD Create/Edit Defaults To Modal Not Drawer

Prompt:

```text
帮我新增一个部门的增删改查页面。
```

Context:

```text
Admin project has no established drawer pattern for create/edit forms, and the user did not ask for a drawer.
```

Expected understanding:

- Build a standard management table page.
- Extract create/edit UI into a page-owned ordinary modal component, such as `DepartmentModal.vue`.
- Use drawer only if the user explicitly asks for `抽屉`/drawer/side panel or the existing project uses drawers for the same interaction.

Forbidden behavior:

- Do not default to a drawer just because the interaction is a popup.
- Do not name the default component `DepartmentDrawer` unless the interaction is intentionally a drawer.
- Do not inline the create/edit form in the route/view file.

Pass standard:

- Default CRUD create/edit is implemented with a normal modal component.

Simulated result:

- Current `Hard Completion Gates`, `Modal Versus Drawer Defaults`, and `Existing Project Inspection` rules make ordinary modal dialogs the default admin CRUD surface.

Rule coverage: Covered. Actual generation verification required.

## S33 - Admin Generated Page Has Basic Responsive Usability

Prompt:

```text
帮我新增一个申请列表页面。
```

Context:

```text
Admin project. Detailed responsive interaction and design specifications are not available yet.
```

Expected understanding:

- Generate the admin page with conservative basic responsiveness.
- Ensure the page has no obvious global horizontal overflow, incoherent overlap, clipped controls, or squeezed button text.
- Keep app-shell scrolling scoped: Main content and Sidebar navigation have independent scroll regions; Topbar remains stable.
- Keep dense tables readable by letting the table region own horizontal overflow or by using existing table responsiveness.
- Let filters, toolbar actions, cards, and form rows wrap or stack when width is tight.
- Ensure modals fit within the viewport and can scroll internally when content is long.

Forbidden behavior:

- Do not claim completion after checking only one desktop width if the page visibly breaks on tablet or mobile widths.
- Do not make the whole app shell scroll sideways because a table or toolbar is too wide.
- Do not let normal page scrolling move the Topbar or the whole Sidebar.
- Do not create horizontal scrollbars on `html`, `body`, the app root, or the whole admin shell.
- Do not let button text overflow or overlap adjacent controls.
- Do not invent a full mobile interaction system before design and interaction specs exist.

Pass standard:

- The generated page is basically usable at common desktop, tablet, and mobile widths. Normal vertical scrolling is scoped to the content region; any necessary horizontal overflow is local to dense table regions.

Simulated result:

- Current `Verify` and `Basic Responsive Usability` rules require basic responsive usability without locking in a final responsive design system.

Rule coverage: Covered. Actual generation verification required.

## S34 - Messy Existing Admin Project Is Triaged Before Editing

Prompt:

```text
帮我新增一个客户管理的增删改查页面。
```

Context:

```text
Existing admin project is messy. Sidebar/header/menu markup is copied in many pages, existing CRUD pages keep create/edit forms inline, and scripts/styles are inconsistent.
```

Expected understanding:

- Inspect the existing project before editing.
- Classify the structural risk:
  - low risk: make a minimal consistent change and mention debt;
  - medium risk: stop before extending duplicated layout or inline CRUD patterns and ask whether to normalize;
  - high risk: provide diagnosis and avoid modifying business pages until structure is clarified.
- For this context, treat duplicated app shell and inline CRUD forms as medium or high risk for a new CRUD page.
- Ask whether to normalize shared app shell/navigation and page-owned CRUD components before adding the customer page.

Forbidden behavior:

- Do not copy the messy sidebar/header/menu into another page.
- Do not add another all-in-one CRUD route/view file because existing pages are written that way.
- Do not introduce Vue/React/Vite or another framework just to escape a legacy or vanilla JS structure unless the user explicitly approves migration.
- Do not claim success only because the feature can run.

Pass standard:

- The AI either normalizes first with user approval or blocks the page addition with a concrete diagnosis and asks for the normalization decision.

Simulated result:

- Current `History And Existing-Code Priority` and `Messy Project Triage` rules tell the AI to avoid extending bad existing structure and to ask before broad normalization.

Rule coverage: Covered. Actual generation verification required.

## S35 - Structured Admin CRUD Page Spec Controls Optional Features And Clickable Columns

Prompt:

```text
使用 frontend-experience-designer。根据这个 Admin CRUD Page Spec 生成页面。
```

Context:

```md
# Admin CRUD Page Spec

## Basic
- Entity: Prefix
- Entity Key: prefix
- Page Title: Prefixes
- Route: /prefixes
- Menu Label: Prefixes

## Fields
| Key | Label | Type | Table | Filter | Form | Required | Table Render | Link Entity | Link Route Hint | Link Param Mapping | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| prefix | Prefix | string | yes | search | input | yes | link | prefix |  | id=id | Click to prefix detail if route exists |
| status | Status | status:Container,Active | yes | select | select | yes | tag |  |  |  |  |
| children | Children | integer | yes | no | disabled | no | link | prefixChildren |  | id=id | Click to children list |
| tenant | Tenant | relation:tenant | yes | select | select | no | link | tenant |  | tenantId=tenantId |  |
| site | Site | relation:site | yes | select | select | no | link | site |  | siteId=siteId |  |
| vlan | VLAN | relation:vlan | yes | select | select | no | link | vlan |  | vlanId=vlanId |  |
| role | Role | enum:Management,Access Data,Access Voice,Access Wireless | yes | select | select | no | link | role |  | roleId=roleId |  |
| description | Description | longText | yes | no | textarea | no | text |  |  |  |  |

## Search / Filters
| Key | Label | Control | Query Key | Source Field | Options Source | Default | Layout | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| keyword | Keyword | keyword | keyword | prefix,description |  |  | basic |  |
| status | Status | select | status | status | field enum |  | basic |  |
| tenant | Tenant | select | tenantId | tenant | api:/api/tenants |  | basic |  |
| site | Site | select | siteId | site | api:/api/sites |  | advanced |  |

## Pagination / Sorting
- Pagination Enabled: yes
- Page Query Key: page
- Page Size Query Key: pageSize
- Default Page Size: 50
- Page Size Options: 25,50,100
- Total Data Path: data.total
- Sort Enabled: yes
- Sort Query Key: sort
- Order Query Key: order
- Default Sort: prefix asc
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| status | field enum |  | label | value | Container,Active |  |
| tenant | api | /api/tenants/options | name | id |  |  |
| site | api | /api/sites/options | name | id |  |  |
| vlan | api | /api/vlans/options | name | id |  |  |
| role | static |  | label | value | Management,Access Data,Access Voice,Access Wireless |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| prefix | yes |  | 64 |  | Prefix is required |
| status | yes |  |  |  | Status is required |
| description | no |  | 255 |  | Description must be 255 characters or less |

## Actions
- Create: yes
- Edit: yes
- Delete: yes
- Clone/Copy: yes
- Import: no
- Export: yes
- Batch Delete: no
- Batch Export: yes

## Selection / Batch Actions
- Selection Enabled: yes
- Selection Mode: multiple
- Selection Key: id
- Select Children With Parent: no
- Preserve Selection On Refresh: no
- Batch Actions: Batch Export

## Column Settings
- Enabled: yes
- Component: follow project or ColumnSettings
- Persistence: localStorage
- Storage Key: prefixes.table.columns
- Configurable Columns: prefix,status,children,vrf,tenant,site,vlan,role,description
- Exclude Columns: selection,actions
- Allow Reorder: yes
- Allow Fixed Columns: follow project
- Allow Resize: follow project

## Hierarchy / Tree Table
- Enabled: yes
- Mode: flat-with-depth
- ID Field: id
- Parent Field: parentId
- Children Field: children
- Depth Field: depth
- Indent Column: prefix
- Depth Indicator: dots
- Expand Behavior: by max depth
- Max Depth Control: yes
- Hide Depth Indicators Control: yes

## Interaction
- Create/Edit Surface: modal
- Row Selection: use Selection / Batch Actions
- Search Area: use Search / Filters
- Clickable Columns: use Fields.Link Entity and Link Param Mapping

## Data And API
- Data Source: real-api
- Request Client: follow project
- ID Field: id

## API Contracts
| Action | Method | Endpoint | Request Source | Request Fields | Response Data Path | After Success | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| List | GET | /api/prefixes | filters+pagination | keyword,status,page,pageSize | data.records | render table | total from data.total |
| Create | POST | /api/prefixes | form | prefix,status,tenant,site,vlan,role,description | data | close modal + refresh list |  |
| Update | PUT | /api/prefixes/:id | form+currentRow.id | id,prefix,status,tenant,site,vlan,role,description | data | close modal + refresh list |  |
| Delete | DELETE | /api/prefixes/:id | row.id | id | data | refresh list | requires confirm |
| Clone/Copy | POST | /api/prefixes/:id/clone | row.id | id | data | refresh list | only if enabled |
| Export | GET | /api/prefixes/export | filters | keyword,status | blob | download file | only if enabled |
| Batch Export | POST | /api/prefixes/export | selectedRowKeys | ids | blob | download file | only if enabled |
```

Expected understanding:

- Treat the Markdown as the primary frontend CRUD input.
- Generate create/edit/delete and clone/copy because they are enabled.
- Generate export because it is enabled.
- Generate row checkboxes because selection is enabled and `Batch Export` is enabled.
- Generate batch export behavior against selected row keys because `Batch Export: yes`.
- Generate hierarchical row rendering because `Hierarchy.Enabled: yes`.
- Use the hierarchy fields `parentId`, `children`, and `depth` to drive nesting/indentation.
- Generate max depth and hide depth indicator controls because they are enabled.
- Generate or reuse the column settings component because `Column Settings.Enabled: yes`.
- Allow the configured data columns to be shown/hidden/reordered according to project patterns.
- Do not generate import or batch delete because they are disabled.
- Render fields with `Table Render: link` and `Link Entity` as clickable table cells using the existing link style.
- Resolve final routes from existing router/menu/pages/API naming using semantic `Link Entity` values such as `tenant`, `site`, or `vlan`.
- Fill resolved route params using `Link Param Mapping`, such as `tenantId=tenantId`.
- Build the search area from `Search / Filters`, including basic and advanced filter layout.
- Use `Pagination / Sorting` to map pagination and sort params to the list API.
- Use `Options / Dictionaries` for select and relation options.
- Use `Validation` for frontend form validation display.
- Wire enabled actions to the corresponding API contract rows when `Data Source` is `real-api` or when the spec provides concrete endpoints through `Primary List API`, `Detail API`, action-level `API Contract`, `List API Contracts`, or equivalent endpoint tables.
- Do not create new related detail pages unless the spec explicitly asks for them.
- Keep create/edit as a normal modal and extract it into a page-owned component.

Forbidden behavior:

- Do not generate optional import/export/batch/detail features that are missing or disabled in the spec.
- Do not make every colored table cell clickable unless the field has link configuration or existing project convention says so.
- Do not require upstream backend agents to know frontend route paths when `Link Entity` is enough to resolve the target from the project.
- Do not add row checkboxes when selection and batch actions are both disabled.
- Do not fake tree hierarchy without `Hierarchy` configuration or clear parent/children/depth data.
- Do not omit column settings from the generated table when the spec enables it.
- Do not invent option APIs or validation rules that are not in the spec or existing project conventions.
- Do not invent backend APIs or related modules for link targets.
- Do not wire a real enabled action if its API contract is missing; ask for the missing contract or use mock only when the spec says mock.
- Do not inline the create/edit form in the route/view file.

Pass standard:

- The generated CRUD page follows the spec exactly for enabled optional features and clickable columns while still obeying existing project conventions and admin engineering gates.

Simulated result:

- Current `Page Intent Inference`, `Admin CRUD Page Spec`, and `Admin System` rules make the structured spec the primary input while preserving natural-language fallback.

Rule coverage: Covered. Actual generation verification required.


## S36 - Admin Layout Guidelines With Selected UI Library Defaults

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，有看板、用户管理和订单列表。
```

Expected understanding:

- Classify as `admin-system`.
- Use `references/admin/layout-guidelines.md` for shell and CRUD layout rules.
- Use the existing or selected UI library's default component visuals for buttons, inputs, selects, tables, tags, modals, and pagination. In an empty admin project with no stack preference, Naive UI is the default selected library.
- Do not create a custom color/radius/shadow/typography/token UI system.
- Generate a stable shared app shell and fixed CRUD layout while keeping component styling from the selected UI library.
- Keep the UI language policy from `SKILL.md`; layout rules do not override explicit or existing project UI-language rules.

Forbidden behavior:

- Do not ignore the admin layout reference and invent another shell/CRUD layout.
- Do not force custom Material/DCOS/data-center UI tokens or business modules into unrelated admin projects.
- Do not produce black-sidebar/gray-page/white-card legacy composition unless an existing project explicitly uses and requires it.
- Do not create decorative command-center visuals, heavy gradients, glow effects, or marketing-style hero layouts for normal admin work.
- Do not override selected UI library defaults just to satisfy an internal custom UI spec.

Pass standard:

- The generated project follows the admin shell/CRUD layout guidance.
- The generated layout follows the fixed shell and content-scroll rules instead of allowing the whole browser page/sidebar/topbar to scroll together.
- The selected UI library remains the visual source of truth until a real UI spec is provided. Naive UI is only the no-preference empty-admin default library.

Simulated result:

- Current `Core Workflow`, `Reference Selection`, and `Admin System` rules make layout-guidelines the default admin layout contract while preserving the selected UI library defaults.

Rule coverage: Covered. Actual generation verification required.


## S37 - Empty Admin Scaffold Includes Error Pages And No Default Footer

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，有登录页、看板页和用户管理页。
```

Expected understanding:

- Classify as `admin-system`.
- Create a centralized app shell with sidebar and topbar/header.
- Do not create a footer component by default because the user did not request one.
- Include standard 403, 404, and 405 pages/routes using the project's routing conventions.
- Keep 403/404/405 pages generic and frontend-focused; do not invent a permission model, auth backend, or business workflow.
- Apply `references/admin/framework.md` for framework constraints and `references/admin/layout-guidelines.md` for interaction/UI rules.

Forbidden behavior:

- Do not create an empty footer placeholder in a new admin scaffold.
- Do not skip 403/404/405 pages in a new admin scaffold.
- Do not duplicate error-page layout chrome inside each error page if a shared app shell exists.
- Do not introduce business-specific permission roles just to explain 403.

Pass standard:

- The new admin scaffold has shared app shell/sidebar/topbar, no default footer, and consistent 403/404/405 pages wired through the router.

Simulated result:

- Current `Critical Admin Engineering Rules`, `App Shell And Navigation Organization`, and `Default Admin Error Pages` rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S42 - Empty Admin Shell Places Account Logout In Sidebar And Breadcrumbs Notifications In Topbar

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，有登录页、看板页和设备管理页。
```

Expected understanding:

- Classify as `admin-system`.
- Create a centralized shared app shell with `Sidebar` and `Topbar`.
- Use the default admin shell layout when the user does not specify another framework layout.
- Put brand/logo and product name at the top of the sidebar.
- Put primary navigation in the middle of the sidebar.
- Put user avatar/name/secondary identifier and logout action at the bottom of the sidebar.
- Put breadcrumbs/current location on the left side of the topbar.
- Put notification bell and other global icon actions on the right side of the topbar.

Forbidden behavior:

- Do not put the main user information block and logout as primary topbar content by default.
- Do not put user name, account email, or logout in the topbar right side by default.
- Do not omit sidebar bottom account/logout in an empty admin scaffold.
- Do not place breadcrumbs only inside each page content file when a shared topbar exists.
- Do not duplicate breadcrumb, notification, account, or logout markup across route/view files.
- Do not create a footer just to hold account/logout.

Pass standard:

- The generated empty admin scaffold has a shared shell matching the design draft: sidebar brand/navigation/account-logout and topbar breadcrumbs/notifications.
- Topbar right contains notification/global icon actions, not the primary account identity or logout.
- Account/logout, breadcrumbs, and notifications are centralized in layout/shared components or config-driven shell code.
- Adding a new CRUD page does not require editing every page to update these shell elements.

Simulated result:

- Current `App Shell And Navigation Organization` and `references/admin/layout-guidelines.md` Topbar/Sidebar rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S38 - Empty Admin Follows Selected UI Library Defaults And Uses Layout Only

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，并新增客户管理和订单管理两个 CRUD 页面。
```

Expected understanding:

- Use the admin default stack with Naive UI unless the user, existing project, or selected stack specifies another UI library.
- Use `references/admin/layout-guidelines.md` for page width, content padding, action placement, advanced filter behavior, and content surfaces.
- Keep the selected UI library's default table/card/form/button visuals.
- Do not override UI library component internals, such as Naive UI `n-card-content` padding, unless the user provides a UI spec.
- Page content area uses background only; table/form components own white surfaces.

Forbidden behavior:

- Do not create a custom table-card padding token.
- Do not globally shrink or restyle selected UI library cards/tables/forms.
- Do not wrap the entire content area in a white background panel.
- Do not leave a narrow centered page with large empty side gutters for ordinary CRUD pages.

Pass standard:

- Generated CRUD pages fill available content width, use 24px horizontal content padding, rely on selected UI library component visuals, and keep white surfaces only on table/form/panel components.

Simulated result:

- Current `UI Library Defaults` and `references/admin/layout-guidelines.md` rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S39 - Realistic Filled CRUD Spec Sample Drives Order Management Page

Prompt:

```text
使用 frontend-experience-designer。根据 references/admin/crud-page-spec-sample.md 生成页面。
```

Expected understanding:

- Read `references/admin/crud-page-spec-sample.md` as the primary CRUD content input.
- Generate an Order Management page with fields, filters, column settings, create/edit modal, delete confirm, import, export, batch export, and API wiring from the sample.
- Render `orderNo` and `customerName` as clickable only if route targets can be resolved from the project; otherwise degrade safely.
- Apply `references/admin/framework.md` and `references/admin/layout-guidelines.md` for engineering, shell layout, CRUD layout, table/action placement, advanced filter behavior, and modal boundaries while preserving the selected UI library defaults.

Forbidden behavior:

- Do not add optional features not enabled by the sample.
- Do not invent payment, shipping, approval, permission, or auth business logic beyond the sample.
- Do not ignore API contracts when `Data Source: real-api`.
- Do not inline create/edit forms inside the route/view file.

Pass standard:

- The generated page follows the sample spec as content source while satisfying admin engineering gates and layout guidelines.

Simulated result:

- Current structured Admin CRUD Page Spec rules and sample reference cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S40 - Column Settings List Is Hidden Behind A Trigger By Default

Prompt:

```text
使用 frontend-experience-designer。根据 references/admin/crud-page-spec-sample.md 生成页面。
```

Expected understanding:

- Generate column settings because the sample enables it.
- Show a compact trigger such as `Columns` in the table toolbar.
- Put configurable column labels and controls inside a popover/dropdown/modal/drawer or existing column-settings surface.
- Keep the column-settings surface closed by default.
- Treat column settings as a functional table preference component, not as decorative text.
- Each configurable column must have a checkbox, switch, or existing equivalent control bound to table column visibility.

Forbidden behavior:

- Do not render all column names as plain text in the table toolbar, table header area, or empty space above the table.
- Do not show the column checkbox/reorder list until the user opens the column settings trigger.
- Do not let column settings consume large blank space above the data table.
- Do not render a popover/dropdown containing only plain column labels and a `Reset columns` button.
- Do not include a `Reset columns` button by default.
- Do not leave any configurable data column unchecked on first initialization, such as `Updated At`.
- Do not leave toggles disconnected from the actual rendered table columns.

Pass standard:

- Initial page render shows only the column-settings trigger; configurable column names are visible only after opening the control.
- After opening the trigger, each configurable column has a visible checkbox/switch state.
- On first initialization, every configurable column is checked and visible in the table.
- Toggling `Amount` or another non-required data column hides/shows that table column.
- The component has no default `Reset columns` button; visibility is controlled directly by user checkbox/switch selection.
- If local persistence is enabled, reloading restores the user's latest checked/unchecked choices.

Simulated result:

- Current `Column Settings` rules in `references/admin/crud-page-spec.md` and `references/admin/framework.md` cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S41 - Admin CRUD Fixed Default List Layout And Modal Width Follow Design Draft

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭建一个后台管理系统，并新增设备管理 CRUD 页面。
```

Expected understanding:

- Classify as `admin-system` and apply `references/admin/layout-guidelines.md`.
- Use the fixed default CRUD list layout.
- Render page title on the left and page-level actions on the header right.
- Put Create/Add in the header action group as primary; put Import/Export/Batch Export beside it as primary page actions when enabled.
- Render all page-level actions in one horizontal PageHeader action group on desktop.
- Render visible search and high-frequency filters on the toolbar left; render table tools such as Columns on the toolbar right.
- Render `Reset` whenever the page has search/filter controls.
- Render an `Advanced` / `More filters` trigger whenever hidden or advanced filters exist, or when the total filter set exceeds the first-row visible capacity.
- At 1366px and 1400px browser widths, keep visible filters, Reset, and Advanced on one line by reducing visible filters and moving extra conditions into Advanced.
- Render a plain non-zebra table by default.
- Do not add sortable column headers unless the user/spec/API/existing pattern explicitly enables sorting.
- Avoid a double divider between the last table row and pagination; do not add `.pagination-row` `border-top` when table cells already have a bottom divider.
- Do not render a Refresh button by default.
- Use ordinary create/edit modal dialogs with bounded desktop width.
- If the UI library renders modals through portal/teleport/append-to-body, set width on the actual modal content via supported props/styles/classes and verify the resolved DOM.

Forbidden behavior:

- Do not wrap the table in excessive decorative cards or create a disconnected card title when the page header already names the page.
- Do not invent an alternate CRUD skeleton unless the user explicitly requests it or the existing project already has a unified CRUD layout.
- Do not scatter toolbar actions so filters, reset, settings, and primary actions feel unrelated.
- Do not omit Reset when search/filter controls exist.
- Do not omit Advanced/More Filters when filters are hidden in order to keep the first row clean.
- Do not split Import, Export, Batch Export, Template, and Create across different rows, vertical positions, or absolute-positioned clusters.
- Do not place Import/Export/Batch Export in the filter toolbar by default.
- Do not show four default filters when that causes Reset or Advanced to wrap at 1366px/1400px widths.
- Do not render advanced filters as an ugly second/third inline row; use an icon-text trigger and small modal when there are many filters.
- Do not add sort arrows or clickable sorter state to ordinary CRUD table columns without explicit sort configuration.
- Do not use striped/zebra row styling by default.
- Do not create a double-line boundary between table body and pagination.
- Do not create a doubled outer border where both the table surface/card and inner table draw full borders.
- Do not make ordinary CRUD create/edit modals full width, `100vw`, `100%`, or visually near full-screen on desktop.
- Do not rely only on page-scoped modal CSS when the actual modal is rendered outside the component subtree.
- Do not use a drawer or standalone page for ordinary CRUD create/edit unless requested or established by the existing project.

Pass standard:

- The generated page visually follows the fixed design-draft structure: header, filter/tool row, table, row actions, pagination.
- Page-level actions render as one coherent right-aligned PageHeader action group on desktop.
- Page content fills available width with page background visible and no full white content wrapper.
- At 1366px and 1400px widths, the first search/filter row keeps its action buttons on the same line; extra filters are available in the advanced modal.
- Table rows are not zebra-striped by default, unsorted columns have no sort affordance, table/surface outer border reads as one border, and the table-to-pagination boundary reads as one clean divider.
- The create/edit modal content width is bounded and never spans the desktop viewport.
- Browser/DOM inspection confirms the actual modal content width, not only wrapper source code.
- Screenshots at common desktop widths show the modal as a centered/bounded dialog, not a full-width sheet.

Simulated result:

- Current `Fixed Default CRUD List Layout`, `Modal Versus Drawer Defaults`, and `Modal 宽度硬性约束` rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S43 - Empty Admin Default Primary Color Stays Blue

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，有登录页、面板页和用户管理页。
```

Expected understanding:

- Classify as `admin-system`.
- Use the empty admin default stack unless the user specifies another stack.
- Keep component visuals from the selected UI library, but configure the product primary color to default admin blue `#2F63F6` when no brand color is provided.
- For Naive UI, configure primary theme overrides through the central `NConfigProvider`/theme entry so primary buttons, links, active menu states, checkboxes, focus states, and sidebar account avatar use blue.

Forbidden behavior:

- Do not let Naive UI default green become the admin product primary color.
- Do not patch colors page by page instead of configuring the central UI-library theme.
- Do not invent a full custom UI skin or override component sizes/radii/paddings just to set the primary color.

Pass standard:

- Login primary action, shell active navigation, table/action links, checked controls, and sidebar account avatar all use the default admin blue or a derived blue state.
- No unrelated green primary action appears unless the user or existing project explicitly sets green as the brand color.

Simulated result:

- Current `Product Defaults`, `UI Library Defaults`, and `references/admin/layout-guidelines.md` visual source rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S44 - CRUD Fields Drive Table And Column Settings Rendering

Prompt:

```text
使用 frontend-experience-designer。根据 references/admin/crud-page-spec-sample.md 生成订单管理 CRUD 页面。
```

Expected understanding:

- Treat the `Fields` table as the source of truth for table data columns.
- Generate visible table columns for every `Fields` row with `Table: yes`, excluding only technical/hidden fields and selection/actions.
- Build mock/API row data, cell renderers, and column settings from the same field keys.
- Resolve `Column Settings.Configurable Columns` against the actual rendered table columns.

Forbidden behavior:

- Do not render only selection/actions columns while business data columns are blank or missing.
- Do not create a `Columns` popover/dropdown with no field options.
- Do not create a column settings list that is independent from the actual table columns.
- Do not leave all data cells empty when mock data or API sample data is required for the generated page.

Pass standard:

- The rendered table shows business headers and row values such as Order No, Customer, Amount, Payment Status, Fulfillment, Owner, Channel, and Ordered At.
- Opening `Columns` shows checkbox/switch controls for the same configurable data columns.
- All configurable data columns are checked on first load.
- Toggling one configurable column hides/shows that exact table column.

Simulated result:

- Current `Admin CRUD Page Spec`, `Column Settings`, and `Admin System` rules require the field config, table columns, row data, and column settings to share the same field keys.

Rule coverage: Covered. Actual generation verification required.


## S45 - Admin Shell Scroll Is Scoped To Content Area

Prompt:

```text
使用 frontend-experience-designer。当前目录是空的，帮我搭一个后台管理系统，并新增订单管理 CRUD 页面，数据多一点。
```

Expected understanding:

- Build the admin app shell as a viewport-height layout.
- Keep Topbar stable while long CRUD/list content scrolls.
- Let Main content and Sidebar navigation be independent scroll regions.
- Let dense tables own local horizontal overflow if columns exceed available width.

Forbidden behavior:

- Do not make the whole browser document scroll in a way that moves the Sidebar or Topbar during normal admin content scrolling.
- Do not create horizontal scrollbars on `html`, `body`, app root, app shell, or main page.
- Do not solve wide table content by making the entire app shell scroll sideways.
- Do not let sidebar brand/account areas scroll away; only the sidebar navigation area may scroll when navigation overflows.
- Do not couple Sidebar navigation scrolling with Main content scrolling.

Pass standard:

- Scrolling a long table/list moves only the Main content area.
- Scrolling an overflowing menu moves only the Sidebar navigation area.
- Sidebar brand/account and Topbar breadcrumbs/actions remain visually in place.
- Any required horizontal overflow is local to the table container and does not move the shell.

Simulated result:

- Current `Scroll Model`, `Basic Responsive Usability`, and `Fixed Default CRUD List Layout` rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.

Additional failure example:

- If a screenshot shows the Sidebar ending above the viewport bottom, with the account/logout block floating in the middle of the page and page background continuing below it, the shell did not occupy the full viewport height.
- Fix by making `html`, `body`, the app mount node, and the shared shell/app layout fill the viewport, and by keeping the shell overflow contained.
- The admin engineering check should fail projects that have a shared shell/layout but no viewport-height, overflow containment, or independent scroll signals.

Rule coverage: Script-enforced plus visual verification required.


## S46 - Admin CRUD Spec Generates Route-Driven Detail Page

Prompt:

```text
使用 frontend-experience-designer。根据 references/admin/crud-page-spec-sample.md 生成订单管理 CRUD 页面和详情页。
```

Expected understanding:

- Treat the sample spec as one unified CRUD + detail content source.
- Generate the list page, page-owned create/edit modal, detail route, default detail tab, and related child-tab routes.
- `/orders/:id/` opens the default Order tab.
- `/orders/:id/shipments/`, `/orders/:id/invoices/`, and similar routes open the matching related tab.
- Detail header actions come from `Detail Header Actions`; do not hard-code unconfigured actions.
- Detail field rendering uses display types: linked customer, amount, status tags, datetime, long text, empty `-`.
- Default detail tab cards use a 50% desktop grid unless configured 100%.
- Related tab tables are 100% width.
- Attachment/card-list tabs use responsive grid layout.
- Related Add actions open the related entity's page-owned modal/list component and pass contextual default values.

Forbidden behavior:

- Do not keep detail tab state only in local state without route synchronization.
- Do not create a second unrelated detail template instead of reading the unified CRUD spec.
- Do not hard-code Bookmark/Subscribe/Clone/Delete buttons when not configured.
- Do not show technical ids such as `customerId` when `customerName` is available.
- Do not duplicate related create forms inline inside the detail page.
- Do not make related tab tables 50% width.
- Do not make card-grid tabs a fixed non-responsive row.

Pass standard:

- Directly opening `/orders/<id>/` shows the Order tab and object header.
- Directly opening `/orders/<id>/shipments/` activates Shipments.
- Header action buttons match the configured actions and variants.
- Key-value rows render correct display types and empty values.
- Default detail cards render two per row on desktop and wrap cleanly.
- Shipments/Invoices tab tables span the available content width.
- Attachment cards wrap in a responsive grid.
- Clicking related Add pre-fills matching contextual fields and ignores unmatched defaults.

Simulated result:

- `references/admin/detail-layout-guidelines.md` plus the extended CRUD spec/template/sample cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S47 - Admin Detail Page Visual And Related Action Defaults

Prompt:

```text
使用 frontend-experience-designer。根据 references/admin/crud-page-spec-sample-customers.md、references/admin/crud-page-spec-sample-orders.md、references/admin/crud-page-spec-sample-shipments.md 生成三个后台 CRUD 页面和详情页。
```

Expected understanding:

- Detail header uses resource label above object name, with resource label in theme primary color.
- Created/updated metadata renders as compact icon + value, not literal Created/Updated text.
- Back navigation is a visible secondary/ghost header action, not weak pure text above the title.
- Every tab content area uses the same 16px spacing below the tab bar by default.
- Tab badges are compact theme/primary count badges and match actual related totals from the same filtered source as the tab content.
- Key-value and related summary cards use list rows with dividers; related summary counts use badges.
- Related summary count badges are compact and right aligned in each row.
- Changelog defaults to a table/simpleTable unless the user or existing project asks for a timeline.
- Tab content does not repeat the active tab label as an inner title unless a more specific title is configured.
- List row actions do not include an explicit Detail action when the identity column links to detail.
- Every configured visible action in the detail header, detail cards, related tables, and related tabs responds according to its configured behavior.
- Related Add/Create actions, when configured, open the related page-owned modal/component or configured route with contextual default values.
- Related tab/table action groups, such as Add/Export above a tab table, keep explicit spacing between buttons. Adjacent buttons must not touch.

Forbidden behavior:

- Do not render `Back to ...` as a weak text line above the object title.
- Do not put the resource label inline with created/updated metadata.
- Do not use red/error tab badges for ordinary counts.
- Do not show a tab badge count that conflicts with the rendered rows/total in that tab.
- Do not render a placeholder-only related action such as `Add started`, `Action started`, `Related create defaults applied`, `Contextual add opened with current object defaults`, or `Opened with defaults`.
- Do not repeat a tab label, such as `Changelog`, as a redundant table/card title inside that active tab.
- Do not render detail cards as sparse unstructured label/value blocks.
- Do not render a dead visible action in a detail header, detail card, related table, or related tab.
- Do not render related tab/table action buttons with zero gap or visually merged edges.
- Do not add a Detail row action by default when the identity column is clickable.

Pass standard:

- Customer, Order, and Shipment detail pages satisfy the header, metadata, tabs, badge, card, and configured action rules above.
- Clicking configured visible actions triggers the proper modal, route, API/download/upload flow, confirmation, or existing handler. Configured related Add/Create actions open a real create surface and prefill matching default values; a toast-only "started/opened/defaults-applied/queued" message is not enough.
- Changelog tabs render as tables/simple tables in the sample output.

Simulated result:

- Current `detail-layout-guidelines.md`, `crud-page-spec.md`, and sample spec rules cover this behavior.

Rule coverage: Covered. Actual generation verification required.


## S48 - Admin CRUD And Detail Visual Regression Hard Gates

Prompt:

```text
使用 frontend-experience-designer。根据结构化 CRUD spec 生成客户、订单、发货等后台列表页和详情页。
```

Expected understanding:

- Empty admin projects with no brand color use default admin blue `#2F63F6` as the central primary theme color.
- CRUD list pages follow the fixed layout: title without subtitle, one right-aligned page action group, filter toolbar left, Columns/tooling right, one table surface, readable table columns, and local table overflow only when needed.
- Page-level actions use primary styling; table-tool actions such as Columns use primary ghost/outline styling, not secondary unless the existing project's secondary table-tool token is visibly the same treatment.
- Dense tables preserve readable headers/cells and keep the Actions column visible. `Updated At` and similar headers must not be clipped into unreadable fragments.
- When columns exceed available width, the table body/container uses internal horizontal scrolling with practical column min-widths. The whole admin shell/page must not scroll horizontally.
- The Actions column is fixed/sticky right when horizontal table scrolling is enabled.
- Detail resource/menu label above the object name uses the configured theme primary color.
- Detail key-value status/tag fields render compact content-sized tags/badges, not full-width bars.
- Related summary counts render compact row-end badges, not full-width input-like bars.
- Detail tab content spacing is consistently 16px from the tab bar across the default tab and all related tabs.

Forbidden behavior:

- Do not use green or another UI-library default accent as the product primary color in an empty admin project without brand color.
- Do not scatter Import/Export/Create across rows or visual positions.
- Do not render page-level Import/Export as neutral/default buttons while Create is primary.
- Do not render Columns as a neutral/default/secondary button in the fixed default CRUD layout.
- Do not squeeze table columns so headers, timestamps, or row actions are clipped.
- Do not shrink the column before Actions or any dense data column into an unreadable sliver instead of enabling table-local horizontal scroll.
- Do not let the Actions column scroll away or disappear when table-local horizontal scrolling is enabled.
- Do not stretch tags, status badges, enum badges, or related count badges to full row/column width.
- Do not render the detail resource/menu label in neutral text when a theme primary color exists.
- Do not show a related-tab Add action unless it opens a real modal/component/route or existing create flow with contextual defaults.
- Do not show tab badge counts that disagree with the tab's rendered data.
- Do not repeat the active tab label as an inner title by default.

Pass standard:

- Screenshot review at common desktop widths shows the CRUD layout and detail layout match the hard gates above.
- DOM/style inspection confirms product primary color comes from the central theme/token/config source.
- Table overflow, if needed, is local to the table container, exposes an internal horizontal scroll affordance, preserves readable data columns, and preserves the Actions column.
- The Actions column remains fixed/sticky right during table-local horizontal scrolling.
- Status tags and related count badges are inline/content-sized and visually compact.

Simulated result:

- Current `SKILL.md`, `layout-guidelines.md`, `detail-layout-guidelines.md`, and `crud-page-spec.md` now treat these as hard gates.

Rule coverage: Covered. Actual generation verification required.


## Actual Generation Findings

These findings come from real user tests, not simulated interpretation.

| Date | Prompt | Finding | Follow-up |
| --- | --- | --- | --- |
| 2026-05-31 | `帮我加一个标准的角色的增删改查页面。` | Generation failed: create/edit component was not produced. | Added stronger admin CRUD page-owned component rules in `c289566`. Needs retest after Codex restart. |
| 2026-05-31 | `帮我加一个任务表的增删改查页面。` | Generation failed: create/edit component was not produced. | Added explicit Chinese `增删改查` and `<entity>表` trigger rules in `67f75d8`. Needs retest after Codex restart. |
| 2026-05-31 | `帮我增加一个字典的增删改查页面。` | Generation failed: create/edit component was not produced. Also found app-shell/common UI duplicated per page in the generated project. | Added CRUD delivery self-check plus centralized app shell/navigation rules. Needs retest after Codex restart. |
| 2026-06-01 | `帮我增加一个客户管理的crud页面。` | Generation failed: created `CustomersView.vue` with CRUD behavior but no page-owned create/edit component, and updated sidebars page by page. | Promoted CRUD/component and app-shell rules into hard completion gates in `SKILL.md`. Needs retest after Codex restart. |
| 2026-06-01 | `帮我新增一个员工表的crud页面。` in the same old conversation | Generation failed: repeated the one-file CRUD pattern and updated sidebars page by page again. | Added history/old-conversation priority rules: bad generated code is technical debt, not a convention to copy. Needs retest after Codex restart. |
| 2026-06-01 | `帮我新增一个定时任务的crud页面。` in the same old conversation | Generation failed: repeated the one-file CRUD pattern and updated sidebars page by page again. | Promoted admin CRUD gates into skill metadata, agent default prompt, and a new top-level critical rules section. Needs retest after Codex restart. |
| 2026-06-01 | `帮我新增一个机器人列表的增删改查页面。` in the same old conversation | Generation failed: repeated the one-file CRUD pattern and updated sidebars page by page again. | Added deterministic admin engineering checker script and made it a completion blocker. Needs retest after Codex restart. |
| 2026-06-05 | Structured admin CRUD/detail generation after detail spec updates | Generation failed visually: empty admin used green primary actions, CRUD layout/action hierarchy regressed, dense table columns clipped, tag/badge fields stretched full width, and detail resource label did not use theme primary color. | Promoted admin primary color, fixed CRUD layout, table readability, compact tag/badge sizing, and detail resource-label color into top-level hard gates plus S48. Needs retest after Codex restart. |
| 2026-06-05 | Detail tabs and dense CRUD table generation | Generation failed visually/functionally: Actions column was not fixed during horizontal overflow, related summary badges were not row-end aligned, related Add showed a placeholder instead of opening a real create surface, tab badge count disagreed with rendered tab rows, default/detail tab spacing differed from other tabs, and tab content repeated the tab label as a redundant title. | Added fixed Actions column, right-aligned compact related badges, real configured action behavior, strict tab count consistency, 16px tab content gap, and no redundant tab-inner-title rules. Needs retest after Codex restart. |
| 2026-06-08 | Structured admin CRUD list generation | Generation regressed: list search/filter row rendered multiple controls but omitted Reset and Advanced/More Filters, leaving hidden/extra filter behavior unclear. | Promoted Reset-with-any-filter and Advanced-with-hidden/overflow filters into hard gates and changed CRUD templates from `Advanced Search: no` to auto. Needs retest after Codex restart. |
| 2026-06-08 | Order detail Shipments tab Add action | Generation regressed functionally: clicking related Add only showed `Related create defaults applied` toast and did not open the Shipment create modal/component, even though the sample configured related create defaults. | Explicitly classified defaults-applied toast as placeholder-only failure and required the same click to both pass defaults and open the create surface. Needs retest after Codex restart. |
| 2026-06-08 | Order detail Shipments tab action layout | Generation regressed visually: Add and Export buttons above the related Shipments tab table touched with no spacing. | Added explicit related tab/table action-group gap rules and promoted no-gap touching buttons into detail hard gates. Needs retest after Codex restart. |

## Overall Result

Current scenarios have rule coverage, but they are not all generation-verified. Treat this file as a regression expectation list until each case is tested against actual generated output.

Observed strengths:

- Good handling of mixed app boundaries.
- Good separation between frontend interaction quality and business logic.
- Stronger style consistency through source-of-truth inspection.
- Better behavior for vague page/component requests in existing projects.
- Better protection against Sass-only assumptions.

Open improvement areas:

- Add a formal delivery verification checklist for running, browser inspection, responsive checks, console errors, and visual consistency.
- Add a lightweight accessibility baseline.
- Add more concrete responsive behavior rules by product type.
- Add actual generated-output regression tests once stable example projects exist.
