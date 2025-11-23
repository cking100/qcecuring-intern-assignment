import React from 'react';
import './Header.css';


interface HeaderProps {
  title: string;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, actions }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">{title}</h1>
        {actions && <div className="flex gap-md">{actions}</div>}
      </div>
    </header>
  );
};
console.log("Layout loaded");
