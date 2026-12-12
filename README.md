# Northstar CRM — Filter Toolbar Assessment

A standalone React + TypeScript prototype for a fictional account-management workspace. It combines text search, status and inclusive created-date filters with a reset action. No backend or real customer data is used.

## Requirements
- Node.js 20.19+ (or 22.12+) and npm.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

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
- Loading, error and empty-result presentations are included. Refresh demonstrates loading; the “Test error” control exposes the recoverable error state.

## Accessibility
Semantic labels, explicit accessible names, table headers, live status/alert roles, visible keyboard focus, native inputs and responsive horizontal table scrolling are included.

## Data
Eight synthetic accounts are defined in `src/data/accounts.ts`. `.example` email domains are intentionally fictional.

## Deployment (GitHub + Vercel)
1. Create a public GitHub repository named `filter-toolbar-assessment`.
2. From this folder run `git init`, `git add .`, `git commit -m "Build accessible filter toolbar prototype"`, then add your GitHub remote and push the `main` branch.
3. Import that repository into Vercel. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
4. After deployment, add the resulting public Vercel URL to your submission notes. Do not submit until you have opened the URL in a private/incognito window and verified it loads.

## Scope notes
This is a front-end-only assessment prototype. Export, create-account and row-action controls are explicitly demo placeholders; they do not call an API. The filter component itself is reusable and has no dependency on the fictional dataset.
