# Frontend Experience Designer Skill

A Codex skill for generating frontend work that respects product type, engineering boundaries, interaction quality, and modern visual standards.

It helps mixed-role teams use AI for frontend tasks without accidentally producing the wrong kind of UI: marketing pages that look like admin dashboards, admin systems that look like old templates, dashboards without data hierarchy, or WebGL/digital-twin screens that treat 3D as decoration.

## What It Does

- Infers the current collaboration mode from the user's request instead of asking for a job title.
- Classifies the product type before designing or scaffolding.
- Resolves architecture boundaries for mixed products, such as official website plus admin app.
- Chooses sensible frontend stack defaults when the user does not care about the stack.
- Applies type-specific UX, visual density, layout, and motion rules.
- Supports an optional structured Admin CRUD Page Spec Markdown entry while keeping natural-language CRUD requests available.
- Supports CRUD entries with optional object detail pages, route-driven detail tabs, related cards/tables, and contextual related-create defaults.
- Enforces runtime preflight checks before using modern frontend tooling.
- Keeps TypeScript projects TypeScript-first, including `vite.config.ts` for new Vite TS projects.
- Follows the current or selected UI library's component defaults for admin visuals; for empty admin projects with no stack preference, Naive UI is only the default library choice, while the default product primary color is admin blue `#2F63F6` unless the user provides another brand color.
- Avoids legacy admin templates such as black sidebars, flat gray backgrounds, and disconnected white cards.

## Product Types

The skill currently covers:

- Marketing sites and official websites
- Admin systems and CRUD back offices
- Dashboards and monitoring views
- Digital twins and WebGL spatial interfaces
- Tool/editor interfaces
- Developer portals and API documentation

## Key Design Principles

- Do not ask unnecessary questions when frontend defaults are enough.
- Ask only about decisions that affect architecture, tooling, or long-lived project boundaries.
- Follow existing project conventions before introducing new ones.
- Treat user role as a temporary collaboration mode, not a fixed identity.
- Do not infer business logic that belongs outside frontend engineering.
- Make product UI feel interactive and complete, even with mock data.
- Prefer existing project UI systems or the selected UI library defaults over invented one-off visual values.

## Repository Structure

```text
.
├── SKILL.md
├── agents/
│   └── openai.yaml
├── references/
│   ├── admin/
│   │   ├── framework.md
│   │   ├── layout-guidelines.md
│   │   ├── detail-layout-guidelines.md
│   │   ├── crud-page-spec.md
│   │   ├── crud-page-spec-authoring-guide.md
│   │   ├── crud-page-spec-template.md
│   │   ├── crud-page-spec-samples.md
│   │   ├── crud-page-spec-sample-customers.md
│   │   ├── crud-page-spec-sample-orders.md
│   │   ├── crud-page-spec-sample-shipments.md
│   │   └── crud-page-spec-sample.md
│   ├── architecture-defaults.md
│   ├── dashboard.md
│   ├── developer-portal.md
│   ├── digital-twin.md
│   ├── existing-project-inspection.md
│   ├── library-selection.md
│   ├── marketing-site.md
│   ├── motion-patterns.md
│   ├── performance-checklist.md
│   ├── premium-website-motion.md
│   ├── project-classifier.md
│   └── tool-editor.md
├── scripts/
│   ├── check-admin-engineering.mjs
│   ├── install-local.bat
│   ├── install-local.command
│   ├── install-local.ps1
│   └── install-local.sh
└── tests/
    └── manual-scenarios.md
```

## Testing Status

`tests/manual-scenarios.md` records expectation cases and rule coverage. A scenario is not considered truly passed until a real Codex generation is inspected against its pass standard.

## Admin CRUD Spec Template

Use [references/admin/crud-page-spec.md](references/admin/crud-page-spec.md) when an upstream backend/admin agent can provide structured CRUD page input. This reference explains the rules Codex uses to interpret the spec, including optional detail pages, object header actions, detail fields, related tabs, and related create defaults.

Use [references/admin/crud-page-spec-authoring-guide.md](references/admin/crud-page-spec-authoring-guide.md) as the detailed authoring guide for backend teammates or upstream agents. It explains how to fill the CRUD/detail spec from real business fields, APIs, actions, related objects, detail tabs, and contextual create defaults.

Use [references/admin/crud-page-spec-template.md](references/admin/crud-page-spec-template.md) as the clean fill-in template for upstream agents or backend teammates. It covers fields, table rendering, search/filter controls, pagination/sorting, option dictionaries, form validation, form controls, column settings, enabled actions, import/export, detail page routing, detail cards, related tabs, API contracts, and clickable semantic targets that the frontend skill resolves against the project router/menu/pages. Natural-language CRUD requests are still supported.

Use [references/admin/crud-page-spec-sample.md](references/admin/crud-page-spec-sample.md) as a realistic filled sample for testing whether Codex interprets structured CRUD inputs correctly.

Use [references/admin/crud-page-spec-samples.md](references/admin/crud-page-spec-samples.md) as maintainer example specs for manual QA. They cover Customers, Orders, and Shipments, including cross-page detail links, route-driven detail tabs, related tables, responsive card-grid tabs, and contextual related-create default values. They are not special trigger phrases; normal generation still follows the structured spec, project conventions, and admin detail/layout rules.

## Default Admin Layout Guidelines

Use [references/admin/layout-guidelines.md](references/admin/layout-guidelines.md) as the default admin shell and CRUD layout contract. It defines sidebar/topbar/account/logout/breadcrumb/notification placement, fixed CRUD list structure, page-level versus table-tool actions, advanced filter behavior, content surfaces, and modal/page layout boundaries. It does not define a custom UI skin; existing projects should follow their current UI library/design system, empty admin projects should follow the selected UI library defaults, and Naive UI is only the default choice when no stack or UI library is specified. For empty admin projects without a brand color, configure the selected UI library's primary theme to admin blue `#2F63F6` instead of inheriting unrelated library default accents such as green.

Use [references/admin/detail-layout-guidelines.md](references/admin/detail-layout-guidelines.md) as the default admin object-detail layout contract. It defines `/entity/:id/` and `/entity/:id/:tab/` tab routes, object headers, configurable header actions, key-value detail cards, field display renderers, 50% detail-card grids, 100% related-tab tables, responsive card grids, related create/edit default-value injection, and detail-page component organization.

## Install Locally

These scripts install the skill into the Codex user config directory, not the Codex app installation directory.

Default install locations:

- macOS/Linux: `~/.codex/skills/frontend-experience-designer`
- Windows: `%USERPROFILE%\.codex\skills\frontend-experience-designer`

If `CODEX_HOME` is set, the scripts install into `$CODEX_HOME/skills/frontend-experience-designer` instead. After installing or updating the skill, restart Codex so the new metadata and instructions are loaded.

### With Git

macOS/Linux:

```bash
git clone https://github.com/gongyong123/frontend-experience-designer-skill.git
cd frontend-experience-designer-skill
bash scripts/install-local.sh
```

macOS double-click option:

```text
Double-click scripts/install-local.command
```

Windows Command Prompt:

```bat
git clone https://github.com/gongyong123/frontend-experience-designer-skill.git
cd frontend-experience-designer-skill
scripts\install-local.bat
```

To update later:

macOS/Linux:

```bash
cd frontend-experience-designer-skill
git pull
bash scripts/install-local.sh
```

Windows Command Prompt:

```bat
cd frontend-experience-designer-skill
git pull
scripts\install-local.bat
```

### Without Git

Use GitHub's **Code > Download ZIP** button and unzip the archive.

macOS/Linux:

```bash
cd frontend-experience-designer-skill-main
bash scripts/install-local.sh
```

macOS double-click option:

```text
Open frontend-experience-designer-skill-main/scripts
Double-click install-local.command
```

Windows:

```text
Open frontend-experience-designer-skill-main\scripts
Double-click install-local.bat
```

Windows PowerShell:

```powershell
cd frontend-experience-designer-skill-main
powershell -ExecutionPolicy Bypass -File scripts\install-local.ps1
```

If the unzipped folder has a different name, `cd` into that folder instead.

Command-line option without Git on macOS/Linux:

```bash
curl -L -o frontend-experience-designer-skill.zip https://github.com/gongyong123/frontend-experience-designer-skill/archive/refs/heads/main.zip
unzip frontend-experience-designer-skill.zip
cd frontend-experience-designer-skill-main
bash scripts/install-local.sh
```

### Manual Copy

This repository is the development workspace for the skill. To make changes take effect in Codex, sync the updated files into the local Codex skills directory:

```bash
mkdir -p ~/.codex/skills/frontend-experience-designer
cp -R SKILL.md agents references ~/.codex/skills/frontend-experience-designer/
```

## Current Focus

The skill is being tuned through practical frontend generation tests. Recent improvements include:

- Dynamic collaboration mode inference
- Node.js and package-manager preflight checks
- TypeScript project consistency rules
- Admin shell and CRUD layout defaults
- UI-library default visual-source rules for admin projects

Future tuning can layer explicit UI specifications on top of the fixed admin layout contract while keeping the skill scoped to frontend engineering and experience quality.
