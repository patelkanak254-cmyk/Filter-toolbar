# Northstar CRM — Filter Toolbar Assessment

A standalone React + TypeScript prototype for a fictional account-management workspace. It combines text search, status and inclusive created-date filters with a reset action. No backend or real customer data is used.

## Requirements
- Node.js 20.19+ (or 22.12+) and npm.

## Run locally
```bash
npm install
npm run dev
```

## Verify
```bash
npm test
npm run build
```

## Component API
`FilterToolbar` is a controlled component:
```tsx
<FilterToolbar value={filters} onChange={setFilters} onReset={reset} error={dateError} />
```
- `value: FilterState` — `search`, `status`, `from`, `to`.
- `onChange(next)` — emits a complete next state whenever an input changes.
- `onReset()` — parent-owned reset callback.
- `error?` — optional validation message announced with `role="alert"`.

## Behavior
- Search matches company, contact, email and account ID, case-insensitively.
- Status options are All, Active, Pending and Inactive.
- Date bounds are inclusive and compare ISO `YYYY-MM-DD` values.
- Invalid reversed date ranges are rejected and show a validation message.
- Reset clears all four filter fields.
- Loading, error and empty-result presentations are included.

## Accessibility
Semantic labels, accessible names, table headers, live status/alert roles, visible keyboard focus, native inputs and responsive horizontal table scrolling are included.

## Data
Eight synthetic accounts are defined in `src/data/accounts.ts`. `.example` email domains are intentionally fictional.

## Deployment
Build command: `npm run build`; output directory: `dist`.

This is a front-end-only assessment prototype using fictional data.
