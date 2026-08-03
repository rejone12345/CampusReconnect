import React, { useState, useCallback } from 'react';
import { Outlet }          from 'react-router-dom';
import DashboardNavbar     from './DashboardNavbar';
import Sidebar             from './Sidebar';

/**
 * DashboardLayout — collapsible sidebar + sticky top navbar.
 * On mobile the sidebar starts closed; on ≥lg it starts open.
 */
const DashboardLayout = () => {
  // Default open on desktop, closed on mobile (controlled via CSS)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = useCallback(() => setSidebarOpen((p) => !p), []);
  const closeSidebar  = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onToggle={toggleSidebar} />

      {/* Main content */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'
        }`}
      >
        <DashboardNavbar onMenuClick={toggleSidebar} />
        <main
          id="main-content"
          className="flex-1 p-4 sm:p-6 overflow-auto"
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          role="button"
          aria-label="Close sidebar"
          tabIndex={0}
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={closeSidebar}
          onKeyDown={(e) => e.key === 'Escape' && closeSidebar()}
        />
      )}
    </div>
  );
};

export default DashboardLayout;
