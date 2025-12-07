import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSidebar } from '../contexts/SidebarContext';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();
  const { isSidebarCollapsed } = useSidebar();

  const navItems = [
    { path: '/home', icon: '', label: 'Home' },
    { path: '/attendance', icon: '', label: 'Attendance' },
    { path: '/timetable', icon: '', label: 'Timetable' },
    { path: '/analytics', icon: '', label: 'Analytics' },
    { path: '/calculator', icon: '', label: 'Calculator' },
    { path: '/tasks', icon: '', label: 'Tasks' },
    { path: '/settings', icon: '', label: 'Settings' }
  ];

  return (
    <aside className={`sidebar glass-panel ${isSidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <img src="/assets/logo.png" alt="BunkMate Logo" className="logo-image" />
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon && <span className="sidebar-icon">{item.icon}</span>}
            <span className="sidebar-label">{item.label}</span>
            {location.pathname === item.path && <span className="sidebar-indicator"></span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;