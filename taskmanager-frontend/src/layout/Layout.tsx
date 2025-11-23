import React from 'react';
import {Sidebar} from './Sidebar';
import {Header} from './Header';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  headerTitle: string;
  headerActions?: React.ReactNode;
  activeTab: 'tasks' | 'audit';
  onTabChange: (tab: 'tasks' | 'audit') => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  headerTitle,
  headerActions,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="app">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
      <main className="main-content">
        <Header title={headerTitle} actions={headerActions} />
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
};
console.log("Layout loaded");
