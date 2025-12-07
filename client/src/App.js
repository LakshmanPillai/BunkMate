import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Removed AuthProvider import
import Attendance from './pages/Attendance';
import SubjectDetail from './pages/SubjectDetail';
import Timetable from './pages/Timetable';
import Analytics from './pages/Analytics';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import Calculator from './pages/Calculator';
import Home from './pages/Home'; // Import Home component
// Removed Login and Register imports
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
// Removed ProtectedRoute import
import { SidebarProvider, useSidebar } from './contexts/SidebarContext';
import './App.css';

function AppLayout({ children }) {
  const { isSidebarCollapsed } = useSidebar();
  
  return (
    <>
      <div className="app">
        <Sidebar />
        <div className={`app-content ${isSidebarCollapsed ? 'no-sidebar' : ''}`}>
          <Header />
          <main className="app-main">
            {children}
          </main>
        </div>
        <BottomNav />
      </div>
      <footer className="app-footer">
        <div className="footer-content">
          <p className="footer-title">BunkMate © 2025</p>
          <p className="footer-sub">Smart Attendance • Smarter Students</p>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    // Removed AuthProvider wrapper
    <SidebarProvider>
      <Router>
        <Routes>
          {/* Removed public routes for login/register */}
          
          {/* Main routes - removed ProtectedRoute wrappers */}
          <Route
            path="/"
            element={
              <AppLayout>
                <Navigate to="/home" replace />
              </AppLayout>
            }
          />
          <Route
            path="/home"
            element={
              <AppLayout>
                <Home />
              </AppLayout>
            }
          />
          <Route
            path="/attendance"
            element={
              <AppLayout>
                <Attendance />
              </AppLayout>
            }
          />
          <Route
            path="/subjects/:id"
            element={
              <AppLayout>
                <SubjectDetail />
              </AppLayout>
            }
          />
          <Route
            path="/timetable"
            element={
              <AppLayout>
                <Timetable />
              </AppLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <AppLayout>
                <Analytics />
              </AppLayout>
            }
          />
          <Route
            path="/tasks"
            element={
              <AppLayout>
                <Tasks />
              </AppLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <AppLayout>
                <Settings />
              </AppLayout>
            }
          />
          <Route
            path="/calculator"
            element={
              <AppLayout>
                <Calculator />
              </AppLayout>
            }
          />
        </Routes>
      </Router>
    </SidebarProvider>
    // Removed AuthProvider closing tag
  );
}

export default App;