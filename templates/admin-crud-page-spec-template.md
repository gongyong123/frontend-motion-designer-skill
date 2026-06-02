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

## Page Structure
- Page Header: yes
- Toolbar: yes
- Filter Area: yes
- Table: yes
- Pagination: yes
- Empty State: yes
- Loading State: yes
- Error State: yes
- Results Count: follow project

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

## Pagination / Sorting
- Pagination Enabled: yes
- Page Query Key: page
- Page Size Query Key: pageSize
- Default Page Size: 20
- Page Size Options: 10,20,50,100
- Total Data Path:
- Sort Enabled: yes
- Sort Query Key: sort
- Order Query Key: order
- Default Sort:
- Client Sort Fallback: follow project

## Options / Dictionaries
| Key | Source | Endpoint | Label Field | Value Field | Options | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| status | field enum |  | label | value | Active,Inactive |  |

## Validation
| Field | Required | Min | Max | Pattern | Message |
| --- | --- | --- | --- | --- | --- |
| name | yes |  |  |  |  |
| status | yes |  |  |  |  |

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
- Delete Confirm: yes
- Row Selection: only if batch action is enabled
- Search Area: use Search / Filters
- Advanced Search: no
- Reset Filters: yes
- Table Column Settings: use Column Settings
- Clickable Columns: use Fields.Link Entity and Fields.Link Route Hint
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
- Data Source: mock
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
