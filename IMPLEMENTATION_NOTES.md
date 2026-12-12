# Detailed Implementation Notes

## 1. Overview
**Product scenario:** Northstar CRM, a fictional customer-account workspace. The screen presents synthetic account records and a reusable filter toolbar. The prototype is standalone and has no real-company integration.

**Stack:** React, TypeScript, Vite, CSS, Vitest and Testing Library. React state is held by the page and passed into `FilterToolbar` as controlled props.

## 2. Component design
`src/components/FilterToolbar.tsx` is intentionally presentational. It receives a `FilterState`, emits the complete updated state through `onChange`, delegates reset to `onReset`, and optionally renders a validation error. This keeps filtering/data ownership outside the component and makes it reusable with another dataset.

`src/types.ts` defines `AccountStatus`, `Account` and `FilterState`. `src/utils.ts` contains pure functions for filtering, date validation and currency formatting. `src/data/accounts.ts` contains eight fictional records.

## 3. Filtering behavior
- Search trims whitespace, normalizes case and matches company, contact, email or account ID.
- Status is a single-select filter with an `All` default.
- `from` and `to` use ISO date strings; comparisons are inclusive.
- Filters are combined with AND semantics.
- Empty search/date values and `All` status are neutral filters.
- If start date is after end date, the range is invalid; results are suppressed and an accessible validation message appears.
- Reset restores `{ search: '', status: 'All', from: '', to: '' }`.

## 4. UI states and interactions
The page includes normal results, no-results guidance, an invalid-date state, a loading state demonstrated by Refresh, and an error/retry branch in the UI state model. The “Test error” control deliberately exposes the error branch for acceptance-check demonstration; it is a simulated state, not a network failure, because the prototype has no backend. The export and create-account controls show explanatory demo notices rather than pretending to persist data.

## 5. Accessibility and responsive design
Inputs have visible labels and accessible names. Validation uses `role="alert"`; loading uses `role="status"`. The data grid uses semantic table markup and header cells. Keyboard focus is visible. Native controls retain standard keyboard behavior. Layout switches to two columns and then one column at narrower widths; the table can scroll horizontally on small screens.

## 6. Test plan
`src/utils.test.ts` covers:
1. Unfiltered baseline.
2. Case-insensitive search.
3. Status filtering.
4. Inclusive date range.
5. Combined filters.
6. No-match search.
7. Empty and valid date ranges.
8. Reversed date range validation.

Run `npm test` and `npm run build` before submission. The tests are included but require `npm install` before execution.

## 7. Three-day execution plan mapping
**Day 1 — API, data, states and sketch:** defined typed `FilterState`/`Account` contracts, sample dataset, pure filtering API and screen structure.

**Day 2 — Component and interactions:** implemented controlled reusable toolbar, search/status/date inputs, reset, validation, responsive styles and accessibility labels.

**Day 3 — Verification and documentation:** added filtering/date utility tests, loading/empty/error UI, README, integration example and this implementation note. Verify in browser at desktop and mobile widths after installing dependencies.

## 8. Acceptance checklist
- [x] Search, status and date filters combined.
- [x] Reset clears every filter.
- [x] Standalone reusable component with typed props.
- [x] Mock data and no real integration.
- [x] Loading, empty and error UI states represented.
- [x] Invalid date range handled.
- [x] Keyboard focus and accessible labels.
- [x] Automated tests supplied.
- [x] Reuse/integration example documented.
- [ ] Run tests/build in your environment after `npm install` and capture results.
- [ ] Push to your GitHub account and publish to Vercel; verify public access.

## 9. Known limitations / next improvements
The prototype is intentionally local and deterministic. A production version would connect a typed API, debounce search, paginate server-side results, add real export/create flows, persist filters in the URL, and include browser-level interaction tests. The error state could be connected to a retryable request once an API exists.
