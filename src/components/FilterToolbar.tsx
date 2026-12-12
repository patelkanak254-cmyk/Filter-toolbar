import type { FilterState } from '../types';
interface Props { value: FilterState; onChange: (next: FilterState) => void; onReset: () => void; error?: string | null; }
export function FilterToolbar({ value, onChange, onReset, error }: Props) {
 const update = (patch: Partial<FilterState>) => onChange({ ...value, ...patch });
 return <section className="filter-panel" aria-label="Account filters">
  <div className="filter-heading"><div><p className="eyebrow">REFINE RESULTS</p><h2>Filters</h2></div><button className="reset-button" type="button" onClick={onReset}>↺ <span>Reset filters</span></button></div>
  <div className="filter-grid">
   <label className="field search-field"><span>Search accounts</span><div className="input-wrap"><span aria-hidden="true">⌕</span><input type="search" value={value.search} onChange={e=>update({search:e.target.value})} placeholder="Company, contact, email or ID" aria-label="Search accounts" /></div></label>
   <label className="field"><span>Status</span><select value={value.status} onChange={e=>update({status:e.target.value as FilterState['status']})} aria-label="Filter by status"><option>All</option><option>Active</option><option>Pending</option><option>Inactive</option></select></label>
   <label className="field"><span>Created from</span><input type="date" value={value.from} max={value.to || undefined} onChange={e=>update({from:e.target.value})} aria-label="Created from" /></label>
   <label className="field"><span>Created to</span><input type="date" value={value.to} min={value.from || undefined} onChange={e=>update({to:e.target.value})} aria-label="Created to" /></label>
  </div>
  {error && <p className="validation" role="alert">{error}</p>}
 </section>;
}
