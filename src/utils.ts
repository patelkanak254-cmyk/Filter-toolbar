import type { Account, FilterState } from './types';
export const initialFilters: FilterState = { search: '', status: 'All', from: '', to: '' };
export function filterAccounts(data: Account[], filters: FilterState): Account[] {
 const query = filters.search.trim().toLocaleLowerCase();
 return data.filter((account) => {
  const searchable = `${account.company} ${account.contact} ${account.email} ${account.id}`.toLocaleLowerCase();
  const matchesSearch = !query || searchable.includes(query);
  const matchesStatus = filters.status === 'All' || account.status === filters.status;
  const date = account.createdAt;
  const matchesFrom = !filters.from || date >= filters.from;
  const matchesTo = !filters.to || date <= filters.to;
  return matchesSearch && matchesStatus && matchesFrom && matchesTo;
 });
}
export function getDateRangeError(from: string, to: string): string | null {
 return from && to && from > to ? 'Start date must be on or before end date.' : null;
}
export function formatCurrency(value: number): string {
 return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}
