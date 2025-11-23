import { Layout } from './layout/Layout';
import { TasksPage } from './pages/TasksPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import  { useState } from 'react';
import './App.css';

type TabType = 'tasks' | 'audit';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('tasks');

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      headerTitle={activeTab === 'tasks' ? 'Tasks Dashboard' : 'Audit Logs'}
    >
      {activeTab === 'tasks' ? <TasksPage /> : <AuditLogsPage />}
    </Layout>
  );
}

export default App;
