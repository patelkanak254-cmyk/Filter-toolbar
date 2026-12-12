export type AccountStatus = 'Active' | 'Pending' | 'Inactive';
export interface Account { id: string; company: string; contact: string; email: string; status: AccountStatus; createdAt: string; value: number; }
export interface FilterState { search: string; status: AccountStatus | 'All'; from: string; to: string; }
