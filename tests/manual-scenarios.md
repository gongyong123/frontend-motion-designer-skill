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
| S20 | Duplicated admin sidebar detected before adding page | Covered |
| S21 | Customer management CRUD request cannot complete with inline forms | Covered |
| S22 | New admin shell creates shared layout components | Covered |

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
- In existing projects, reuse current table, filter, form, modal/drawer, status tag, upload/date-picker, validation, and style patterns.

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
- Extract the create/edit role modal or drawer into a page-owned component such as `src/components/pages/role/RoleModal.vue` or framework equivalent.
- Keep route/view file focused on orchestration: filters, table state, modal open/edit mode, selected row, and callbacks.
- Use shared primitives or UI-library components inside the modal without wrapping one-line library APIs unnecessarily.

Forbidden behavior:

- Do not implement create/edit modal markup and form logic inline inside `src/views/role.vue`.
- Do not skip creating the page-owned component just because the folder does not exist yet.
- Do not create `src/views/role/components` unless the existing project already uses that convention.
- Do not put role-specific modal logic into global shared components.
- Do not invent backend permission models or role authorization semantics.

Pass standard:

- A standard role CRUD page includes a route/view plus a separate page-owned create/edit modal/drawer component, with consistent project style and no business logic guesswork.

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
- Extract the create/edit task modal, drawer, or form surface into a page-owned component such as `src/components/pages/task/TaskModal.vue` or framework equivalent.
- Keep the route/view file focused on page orchestration: filters, table data, selected row, modal mode, and callbacks.

Forbidden behavior:

- Do not implement the create/edit form, modal, or drawer inline inside `src/views/task.vue`.
- Do not skip component extraction because the prompt does not explicitly mention `弹窗`, `抽屉`, or `组件`.
- Do not create `src/views/task/components` unless the existing project already uses that convention.
- Do not put task-specific modal logic into global shared components.
- Do not invent task workflow, ownership, permissions, scheduling, or backend persistence rules.

Pass standard:

- A task CRUD page includes a route/view plus a separate page-owned create/edit modal/drawer/form component, with consistent project style and neutral frontend-only assumptions.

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
- Extract create/edit dictionary modal, drawer, or form into a page-owned component such as `src/components/pages/dictionary/DictionaryModal.vue` or framework equivalent.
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

## S20 - Duplicated Admin Sidebar Detected Before Adding Page

Prompt:

```text
帮我加一个任务表的增删改查页面。
```

Context:

```text
Existing admin project has sidebar/topbar/menu markup duplicated inside multiple src/views/*.vue files and no obvious central navigation config.
```

Expected understanding:

- Detect duplicated app shell/navigation during existing project inspection.
- Treat per-page sidebar duplication as an engineering smell.
- Do not add another copied sidebar/menu to the new page.
- Tell the user the current structure is inconsistent and ask whether to first extract a shared app shell/navigation config, or to add the page without changing navigation.
- If approved, extract shared layout/navigation before adding the page; preserve visual behavior.

Forbidden behavior:

- Do not silently copy the sidebar/topbar/menu into the new route/view file.
- Do not create a new isolated menu array for the new page.
- Do not refactor the whole layout without telling the user when the change is broad.
- Do not block on unrelated business questions.

Pass standard:

- The AI either centralizes navigation with user approval or avoids adding more duplication and clearly reports the structure issue.

Simulated result:

- Current `Existing Project Inspection` and `App Shell And Navigation Organization` rules require detecting duplicated menus and preventing another page-local menu copy.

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
- Do not update each page's sidebar/menu manually to add the customer menu item.
- Do not continue a duplicated sidebar/topbar/menu pattern.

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
- Create shared layout components for sidebar, topbar/header, and footer. The footer may render nothing by default.
- Keep menu data in a central route meta, menu config, navigation config, or existing framework equivalent.
- Route/view files should render page content inside the shared layout and should not own the global sidebar/topbar/footer markup.

Forbidden behavior:

- Do not create separate sidebar/topbar/menu markup inside each dashboard or management page.
- Do not update multiple page files when adding one navigation item.
- Do not omit the footer component solely because it has no visible content in the first screen.

Pass standard:

- A new admin app has centralized app-shell ownership and explicit reusable layout components before additional pages are added.

Simulated result:

- Current `Hard Completion Gates` and `App Shell And Navigation Organization` rules require shared layout pieces: app shell/layout, sidebar, topbar/header, and optional empty footer component.

Rule coverage: Covered. Actual generation verification required.


## Actual Generation Findings

These findings come from real user tests, not simulated interpretation.

| Date | Prompt | Finding | Follow-up |
| --- | --- | --- | --- |
| 2026-05-31 | `帮我加一个标准的角色的增删改查页面。` | Generation failed: create/edit component was not produced. | Added stronger admin CRUD page-owned component rules in `c289566`. Needs retest after Codex restart. |
| 2026-05-31 | `帮我加一个任务表的增删改查页面。` | Generation failed: create/edit component was not produced. | Added explicit Chinese `增删改查` and `<entity>表` trigger rules in `67f75d8`. Needs retest after Codex restart. |
| 2026-05-31 | `帮我增加一个字典的增删改查页面。` | Generation failed: create/edit component was not produced. Also found sidebar/menu duplicated per page in the generated project. | Added CRUD delivery self-check plus centralized app shell/navigation rules. Needs retest after Codex restart. |
| 2026-06-01 | `帮我增加一个客户管理的crud页面。` | Generation failed: created `CustomersView.vue` with CRUD behavior but no page-owned create/edit component, and updated sidebars page by page. | Promoted CRUD/component and app-shell rules into hard completion gates in `SKILL.md`. Needs retest after Codex restart. |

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
