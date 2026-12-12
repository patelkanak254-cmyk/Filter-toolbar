import { useMemo, useState } from 'react';
import { FilterToolbar } from './components/FilterToolbar';
import { accounts } from './data/accounts';
import { filterAccounts, getDateRangeError, initialFilters, formatCurrency } from './utils';
import type { FilterState } from './types';
export default function App() {
 const [filters,setFilters] = useState<FilterState>(initialFilters);
 const [loadState,setLoadState] = useState<'ready'|'loading'|'error'>('ready');
 const error = getDateRangeError(filters.from,filters.to);
 const results = useMemo(()=> error ? [] : filterAccounts(accounts,filters),[filters,error]);
 const activeCount = Number(!!filters.search.trim()) + Number(filters.status !== 'All') + Number(!!filters.from) + Number(!!filters.to);
 const reset = () => setFilters(initialFilters);
 return <main className="app-shell">
  <header className="topbar"><a className="brand" href="#top" aria-label="Northstar CRM home"><span className="brand-mark">N</span>northstar<span className="brand-light">/ CRM</span></a><div className="top-meta"><span className="status-dot"/> Demo workspace <span className="avatar" aria-label="Demo user">DM</span></div></header>
  <div className="content" id="top"><div className="breadcrumbs">Workspace <span>/</span> Customers <span>/</span> Accounts</div><div className="page-title"><div><p className="eyebrow">CUSTOMER RELATIONSHIPS</p><h1>Accounts</h1><p className="subtitle">Manage and track your customer accounts in one place.</p></div><button className="export-button" onClick={()=>window.alert('Demo prototype: export is not connected.')}>↓ <span>Export</span></button></div>
   <FilterToolbar value={filters} onChange={setFilters} onReset={reset} error={error}/>
   <section className="results-section"><div className="results-header"><div><h2>All accounts</h2><p>{error ? 'Correct the date range to see results.' : `${results.length} ${results.length===1?'account':'accounts'} found`} {activeCount>0 && !error && <span className="filter-count">· {activeCount} filter{activeCount===1?'':'s'} applied</span>}</p></div><div className="result-actions"><button className="quiet-button" onClick={()=>{setLoadState('loading');window.setTimeout(()=>setLoadState('ready'),450)}}>↻ Refresh</button><button className="quiet-button" onClick={()=>setLoadState('error')}>Test error</button><button className="primary-button" onClick={()=>window.alert('Demo prototype: account creation is outside this assessment.')}>＋ New account</button></div></div>
    {loadState==='loading' ? <div className="state-card" role="status"><span className="spinner"/> Loading accounts…</div> : loadState==='error' ? <div className="state-card"><strong>We couldn’t load accounts.</strong><p>Check your connection and try again.</p><button className="primary-button" onClick={()=>setLoadState('ready')}>Try again</button></div> : error ? <div className="state-card"><strong>Invalid date range</strong><p>{error}</p></div> : results.length===0 ? <div className="state-card"><div className="empty-icon">⌕</div><strong>No accounts match these filters</strong><p>Try a different search or clear your filters.</p><button className="reset-inline" onClick={reset}>Clear all filters</button></div> : <div className="table-wrap"><table><thead><tr><th>ACCOUNT</th><th>CONTACT</th><th>STATUS</th><th>CREATED</th><th className="amount">ACCOUNT VALUE</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{results.map(a=><tr key={a.id}><td><div className="company-cell"><span className="company-icon">{a.company.slice(0,1)}</span><div><strong>{a.company}</strong><small>{a.id}</small></div></div></td><td><strong className="contact-name">{a.contact}</strong><small className="email">{a.email}</small></td><td><span className={`pill ${a.status.toLowerCase()}`}><i/> {a.status}</span></td><td>{new Date(`${a.createdAt}T00:00:00`).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td><td className="amount">{formatCurrency(a.value)}</td><td><button className="more-button" aria-label={`More actions for ${a.company}`}>···</button></td></tr>)}</tbody></table></div>}
   </section><footer>Showing sample records <span>•</span> Fictional data for demonstration only</footer>
  </div>
 </main>;
}
