import { ReactNode } from 'react';
import { useAppStore } from '../store';
import { Button } from './UI/Button';
import { Moon, Sun, LayoutDashboard, Receipt, PieChart, Shield } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  activeTab: 'overview' | 'transactions' | 'insights';
  onTabChange: (tab: 'overview' | 'transactions' | 'insights') => void;
}

export const Layout = ({ children, activeTab, onTabChange }: LayoutProps) => {
  const { role, setRole, isDarkMode, toggleDarkMode } = useAppStore();

  const handleRoleToggle = () => {
    setRole(role === 'admin' ? 'viewer' : 'admin');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        
        {/* Sidebar */}
        <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hidden md:flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
            <Shield className="w-6 h-6 text-brand-600 dark:text-brand-400 mr-2" />
            <span className="font-bold text-lg text-slate-900 dark:text-white">FinDash</span>
          </div>
          <nav className="p-4 flex-1 space-y-1">
            <button
              onClick={() => onTabChange('overview')}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                activeTab === 'overview'
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mr-3" />
              Overview
            </button>
            <button
              onClick={() => onTabChange('transactions')}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                activeTab === 'transactions'
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
              }`}
            >
              <Receipt className="w-4 h-4 mr-3" />
              Transactions
            </button>
            <button
              onClick={() => onTabChange('insights')}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                activeTab === 'insights'
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
              }`}
            >
              <PieChart className="w-4 h-4 mr-3" />
              Insights
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6">
            <div className="md:hidden flex items-center">
               <Shield className="w-6 h-6 text-brand-600 dark:text-brand-400 mr-2" />
               <span className="font-bold text-lg text-slate-900 dark:text-white">FinDash</span>
            </div>
            <div className="flex items-center space-x-4 ml-auto">
              <div className="flex items-center space-x-2 mr-4 border-r border-slate-200 dark:border-slate-800 pr-4">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Role: {role}</span>
                <Button variant="outline" size="sm" onClick={handleRoleToggle}>
                  Switch to {role === 'admin' ? 'Viewer' : 'Admin'}
                </Button>
              </div>
              <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
                {isDarkMode ? <Sun className="w-5 h-5 text-slate-300" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </Button>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scrollbar-thin">
            <div className="max-w-6xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
