import { useState } from 'react';
import { Layout } from './components/Layout';
import { DashboardOverview } from './components/DashboardOverview';
import { TransactionsList } from './components/TransactionsList';
import { Insights } from './components/Insights';

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'insights'>('overview');

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'overview' && <DashboardOverview />}
      {activeTab === 'transactions' && <TransactionsList />}
      {activeTab === 'insights' && <Insights />}
    </Layout>
  );
}

export default App;
