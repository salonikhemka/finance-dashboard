import { useMemo } from 'react';
import { useAppStore } from '../store';
import { Card, CardContent, CardHeader, CardTitle } from './UI/Card';
import { formatCurrency } from '../utils';
import { Lightbulb, TrendingUp, TrendingDown, Target } from 'lucide-react';
import { format, subMonths, isSameMonth } from 'date-fns';
import { Transaction } from '../types';

export const Insights = () => {
  const transactions = useAppStore((state) => state.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter((t: Transaction) => t.type === 'expense');
    
    // Top spending category
    const categoryTotals = expenses.reduce((acc: Record<string, number>, curr: Transaction) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    const topCategoryEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
    const topCategory = topCategoryEntry ? topCategoryEntry[0] : 'N/A';
    const topCategoryAmount = topCategoryEntry ? (topCategoryEntry[1] as number) : 0;
    const totalExpenses = expenses.reduce((sum: number, t: Transaction) => sum + t.amount, 0);
    const topCategoryPercentage = totalExpenses > 0 ? (topCategoryAmount / totalExpenses) * 100 : 0;

    // Monthly Comparison
    const currentMonth = new Date();
    const lastMonth = subMonths(currentMonth, 1);

    const currentMonthExpenses = expenses
      .filter((t: Transaction) => isSameMonth(new Date(t.date), currentMonth))
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);

    const lastMonthExpenses = expenses
      .filter((t: Transaction) => isSameMonth(new Date(t.date), lastMonth))
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);

    const monthlyChange = lastMonthExpenses > 0 
      ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 
      : 0;

    // Largest Transactions
    const topTransactions = [...expenses]
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);

    return {
      topCategory,
      topCategoryAmount,
      topCategoryPercentage,
      currentMonthExpenses,
      lastMonthExpenses,
      monthlyChange,
      topTransactions
    };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Spending Insights</h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {/* Monthly Summary Box */}
        <Card className="bg-brand-50 border-brand-100 dark:bg-brand-950/20 dark:border-brand-900">
          <CardHeader>
            <CardTitle className="flex items-center text-brand-900 dark:text-brand-100">
              <Lightbulb className="w-5 h-5 mr-2 text-brand-600 dark:text-brand-400" />
              Monthly Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                You spent <strong>{formatCurrency(insights.currentMonthExpenses)}</strong> this month so far.
              </p>
              <div className="flex items-center">
                {insights.monthlyChange > 0 ? (
                  <>
                    <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full mr-3 text-red-600 dark:text-red-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">Spending is up</p>
                      <p className="text-sm text-slate-500">{Math.abs(insights.monthlyChange).toFixed(1)}% higher than last month</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mr-3 text-emerald-600 dark:text-emerald-400">
                      <TrendingDown className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">Spending is down</p>
                      <p className="text-sm text-slate-500">{Math.abs(insights.monthlyChange).toFixed(1)}% lower than last month. Great job!</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Category Box */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-slate-500" />
              Highest Spending Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col justify-center h-full space-y-2">
              <div className="text-3xl font-bold text-slate-900 dark:text-white capitalize">
                {insights.topCategory}
              </div>
              <div className="text-xl font-medium text-slate-600 dark:text-slate-400">
                {formatCurrency(insights.topCategoryAmount)}
              </div>
              <p className="text-sm text-slate-500 mt-2">
                This accounts for <strong className="text-brand-600 dark:text-brand-400">{insights.topCategoryPercentage.toFixed(1)}%</strong> of your total expenses. Consider reviewing this category to find potential savings.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Largest Transactions */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Largest Recent Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.topTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center space-x-4">
                    <div className="hidden sm:block text-sm text-slate-500 w-24">
                      {format(new Date(tx.date), 'MMM dd, yyyy')}
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-slate-100">{tx.description}</h4>
                      <span className="inline-flex flex-shrink-0 items-center px-2 py-0.5 mt-1 rounded-full text-xs font-medium bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        {tx.category}
                      </span>
                    </div>
                  </div>
                  <div className="font-bold text-red-600 dark:text-red-400">
                    -{formatCurrency(tx.amount)}
                  </div>
                </div>
              ))}
              {insights.topTransactions.length === 0 && (
                <p className="text-slate-500 text-center py-4">No recent expenses found.</p>
              )}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};
