import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './BottomNav.css';

function BottomNav() {
  const location = useLocation();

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
    <nav className="bottom-nav glass-panel">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
        >
          {item.icon && <span className="nav-icon">{item.icon}</span>}
          <span className="nav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export default BottomNav;