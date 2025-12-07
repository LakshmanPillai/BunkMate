import React from 'react';
import { useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useSidebar } from '../contexts/SidebarContext';
import './Header.css';

const pageTitles = {
  '/attendance': 'Attendance Overview',
  '/timetable': 'Weekly Timetable',
  '/analytics': 'Analytics Dashboard',
  '/tasks': 'Task Manager',
  '/settings': 'Settings',
  '/calculator': 'Attendance Calculator'
};

function Header() {
  const location = useLocation();
  const { toggleSidebar, isSidebarCollapsed } = useSidebar();
  
  // Get page title, handle subject detail pages
  let pageTitle = pageTitles[location.pathname] || 'BunkMate';
  if (location.pathname.startsWith('/subjects/')) {
    pageTitle = 'Subject Details';
  }

  return (
    <header className={`app-header glass-panel ${isSidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="header-content">
        <div className="logo-section">
          <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
            <span className="toggle-icon">☰</span>
          </button>
          <img src="/assets/logo.png" alt="BunkMate Logo" className="header-logo-image" />
          <div className="logo-text">
            <span className="logo-name">BunkMate</span>
            <span className="logo-tagline">Smart Attendance</span>
          </div>
        </div>
        
        <div className="header-center">
          <h1 className="page-title">{pageTitle}</h1>
        </div>
        
        <div className="header-actions">
          <ThemeToggle />
          <div className="user-avatar">
            
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;