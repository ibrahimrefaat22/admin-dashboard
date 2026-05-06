// ============================================
// DASHBOARD LAYOUT - FIXED
// ============================================

import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/sidebar/Sidebar';
import Navbar from '../components/navbar/Navbar';
import { useAppSelector } from '../hooks/useAppDispatch';
import { selectSidebarCollapsed } from '../store/slices/uiSlice';

const DashboardLayout: React.FC = () => {
  const collapsed = useAppSelector(selectSidebarCollapsed);
  const location = useLocation();

  // FIXED: isMobile بيتحدث مع resize
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const handleResize = (): void => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sidebarWidth = collapsed
    ? 'var(--sidebar-collapsed-width)'
    : 'var(--sidebar-width)';

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'var(--bg-secondary)',
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area - FIXED: marginLeft مش بيتحرك على mobile */}
      <motion.div
        initial={false}
        animate={{ marginLeft: isMobile ? '0px' : sidebarWidth }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          flex: 1,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          overflow: 'hidden',
          minWidth: 0,
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Page Content - FIXED: AnimatePresence هنا بدل App.tsx */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ height: '100%' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>
    </div>
  );
};

export default DashboardLayout;