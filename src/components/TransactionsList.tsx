import { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import { Card, CardContent, CardHeader } from './UI/Card';
import { Button } from './UI/Button';
import { formatCurrency } from '../utils';
import { format } from 'date-fns';
import { Search, Plus, Trash2, Edit } from 'lucide-react';
import { Category, TransactionType } from '../types';

export const TransactionsList = () => {
  const { transactions, role, filters, setFilter, deleteTransaction } = useAppStore();
  const [searchTerm, setSearchTerm] = useState(filters.search);

  // Handle Debounced Search (Simple version)
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setFilter('search', e.target.value);
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t: any) => {
        if (filters.type !== 'All' && t.type !== filters.type) return false;
        if (filters.category !== 'All' && t.category !== filters.category) return false;
        if (filters.search && !t.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
        return true;
      })
      .sort((a: any, b: any) => {
        if (filters.sortField === 'date') {
          return filters.sortDirection === 'desc' 
            ? new Date(b.date).getTime() - new Date(a.date).getTime()
            : new Date(a.date).getTime() - new Date(b.date).getTime();
        } else {
          return filters.sortDirection === 'desc'
            ? b.amount - a.amount
            : a.amount - b.amount;
        }
      });
  }, [transactions, filters]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Transactions</h2>
        {role === 'admin' && (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50"
              />
            </div>
            <select
              value={filters.type}
              onChange={(e) => setFilter('type', e.target.value as TransactionType | 'All')}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50"
            >
              <option value="All">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              value={filters.category}
              onChange={(e) => setFilter('category', e.target.value as Category | 'All')}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50"
            >
              <option value="All">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Salary">Salary</option>
            </select>
            <select
              value={`${filters.sortField}-${filters.sortDirection}`}
              onChange={(e) => {
                const [field, dir] = e.target.value.split('-');
                setFilter('sortField', field as 'date' | 'amount');
                setFilter('sortDirection', dir as 'asc' | 'desc');
              }}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400 border-y border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Description</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium text-right">Amount</th>
                  {role === 'admin' && <th className="px-6 py-3 font-medium text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={role === 'admin' ? 5 : 4} className="px-6 py-12 text-center text-slate-500">
                      No transactions found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((t: any) => (
                    <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">{t.description}</div>
                        <div className="text-xs text-slate-500 capitalize">{t.type}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                          {t.category}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right font-medium whitespace-nowrap ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </td>
                      {role === 'admin' && (
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-brand-600">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-500 hover:text-red-600"
                            onClick={() => deleteTransaction(t.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
