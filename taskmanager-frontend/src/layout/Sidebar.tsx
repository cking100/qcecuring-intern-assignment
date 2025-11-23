import React from 'react';
import { CheckSquare, FileText, LayoutDashboard } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  activeTab: 'tasks' | 'audit';
  onTabChange: (tab: 'tasks' | 'audit') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <LayoutDashboard size={24} />
          <span>Task Manager</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => onTabChange('tasks')}
        >
          <CheckSquare size={20} />
          <span>Tasks</span>
        </button>
        
        <button
          className={`nav-item ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => onTabChange('audit')}
        >
          <FileText size={20} />
          <span>Audit Logs</span>
        </button>
      </nav>
    </aside>
  );
};
console.log("Layout loaded");
