export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Healthcare'
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: Category;
  amount: number;
  type: TransactionType;
}

export type Role = 'admin' | 'viewer';

export type SortField = 'date' | 'amount';
export type SortDirection = 'asc' | 'desc';
export type DateRange = '7d' | '30d' | '90d' | 'all';

export interface Filters {
  search: string;
  category: Category | 'All';
  type: TransactionType | 'All';
  dateRange: DateRange;
  sortField: SortField;
  sortDirection: SortDirection;
}
