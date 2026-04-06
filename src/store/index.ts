import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, Role, Filters } from '../types';
import { mockTransactions } from '../utils/mockData';

interface AppState {
  // Data
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  
  // User Config
  role: Role;
  setRole: (role: Role) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Filters
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;
}

const defaultFilters: Filters = {
  search: '',
  category: 'All',
  type: 'All',
  dateRange: 'all',
  sortField: 'date',
  sortDirection: 'desc'
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial Data (using mock data if empty)
      transactions: mockTransactions,

      // Actions
      addTransaction: (transaction) => set((state) => ({
        transactions: [
          { ...transaction, id: crypto.randomUUID() },
          ...state.transactions
        ]
      })),

      updateTransaction: (id, updatedFields) => set((state) => ({
        transactions: state.transactions.map((t) => 
          t.id === id ? { ...t, ...updatedFields } : t
        )
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      })),

      // Config
      role: 'viewer', // Default role
      setRole: (role) => set({ role }),
      
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      // Filters
      filters: defaultFilters,
      setFilter: (key, value) => set((state) => ({
        filters: { ...state.filters, [key]: value }
      })),
      resetFilters: () => set({ filters: defaultFilters }),

    }),
    {
      name: 'finance-dashboard-storage',
      // We persist everything, but we can selectively omit filters if desired
    }
  )
);
