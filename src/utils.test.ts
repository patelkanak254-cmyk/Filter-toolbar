import { describe, expect, it } from 'vitest';
import { accounts } from './data/accounts';
import { filterAccounts, getDateRangeError, initialFilters } from './utils';
describe('filterAccounts',()=>{
 it('returns all records when no filters are set',()=>expect(filterAccounts(accounts,initialFilters)).toHaveLength(accounts.length));
 it('searches case-insensitively across company/contact/email/id',()=>expect(filterAccounts(accounts,{...initialFilters,search:'JUNIPER'})[0]?.id).toBe('AC-1048'));
 it('filters by status',()=>expect(filterAccounts(accounts,{...initialFilters,status:'Pending'}).every(a=>a.status==='Pending')).toBe(true));
 it('filters inclusively by date range',()=>expect(filterAccounts(accounts,{...initialFilters,from:'2026-10-01',to:'2026-10-31'}).map(a=>a.id)).toEqual(['AC-1046','AC-1045','AC-1044']));
 it('combines search, status and date filters',()=>expect(filterAccounts(accounts,{search:'northwind',status:'Active',from:'2026-09-01',to:'2026-10-01'})).toHaveLength(1));
 it('returns no results for unmatched search',()=>expect(filterAccounts(accounts,{...initialFilters,search:'not-a-company'})).toHaveLength(0));
});
describe('getDateRangeError',()=>{
 it('accepts empty and valid ranges',()=>{expect(getDateRangeError('','')).toBeNull();expect(getDateRangeError('2026-01-01','2026-01-31')).toBeNull();});
 it('rejects a start date after end date',()=>expect(getDateRangeError('2026-12-31','2026-01-01')).toMatch(/on or before/));
});
