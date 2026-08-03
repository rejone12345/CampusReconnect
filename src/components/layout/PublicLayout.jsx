import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import PublicNavbar from './PublicNavbar';
import Footer       from './Footer';

/**
 * PublicLayout — wraps Landing, About, Contact, Privacy pages
 */
const PublicLayout = () => (
  <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
    <PublicNavbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default PublicLayout;
