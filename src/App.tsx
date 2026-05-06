// ============================================
// APP - MAIN ROUTER
// ============================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import OverviewPage from './pages/Overview/OverviewPage';
import ProductsPage from './pages/Products/ProductsPage';
import OrdersPage from './pages/Orders/OrdersPage';
import UsersPage from './pages/Users/UsersPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import SettingsPage from './pages/Settings/SettingsPage';

// Hook - FIXED: بيطبق الـ theme تلقائياً، مش محتاج useEffect تاني
import useTheme from './hooks/useTheme';

const App: React.FC = () => {
  // FIXED: useTheme بيطبق data-theme على document تلقائياً
  // مش محتاج useEffect منفصل هنا
  useTheme();

  return (
    <Router>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-sm)',
            boxShadow: 'var(--shadow-lg)',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            padding: '12px 16px',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#ffffff',
            },
          },
        }}
      />

      {/* Routes - FIXED: شيلنا AnimatePresence من هنا
          ونقلناها لـ DashboardLayout عشان تشتغل صح مع nested routes */}
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* 404 Fallback */}
        <Route
          path="*"
          element={
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                gap: '12px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <span style={{ fontSize: '64px' }}>🔍</span>
              <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a' }}>
                404 - Page Not Found
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b' }}>
                The page you're looking for doesn't exist.
              </p>
              <button
                onClick={() => (window.location.href = '/')}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  background: '#3b82f6',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: 'none',
                  marginTop: '8px',
                }}
              >
                Go Home
              </button>
            </div>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;