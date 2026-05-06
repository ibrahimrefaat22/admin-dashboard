// ============================================
// SIDEBAR - FIXED
// ============================================

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, LogOut, Zap, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SidebarItem from './SidebarItem';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import {
  selectSidebarCollapsed,
  selectSidebarMobileOpen,
  toggleSidebar,
  closeMobileSidebar,
  selectCurrentUser,
  selectUnreadCount,
} from '../../store/slices/uiSlice';
import { NAV_ITEMS, APP_NAME } from '../../utils/constants';
import { getInitials } from '../../utils/formatters';

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const collapsed = useAppSelector(selectSidebarCollapsed);
  const mobileOpen = useAppSelector(selectSidebarMobileOpen);
  const currentUser = useAppSelector(selectCurrentUser);
  const unreadCount = useAppSelector(selectUnreadCount);

  const sidebarWidth = collapsed
    ? 'var(--sidebar-collapsed-width)'
    : 'var(--sidebar-width)';

  // FIXED: effectiveCollapsed - Mobile دايمًا expanded
  const effectiveCollapsed = mobileOpen ? false : collapsed;

  const navItems = NAV_ITEMS.map((item) => ({
    ...item,
    badge: item.id === 'orders' ? unreadCount : undefined,
  }));

  // ─── Sidebar Content ──────────────────────────

  const sidebarContent = (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: effectiveCollapsed ? 'center' : 'space-between',
          padding: effectiveCollapsed ? '20px 12px' : '20px 20px',
          borderBottom: '1px solid var(--border-color)',
          minHeight: 'var(--navbar-height)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--border-radius-sm)',
              background:
                'linear-gradient(135deg, var(--primary-500), var(--primary-700))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Zap size={20} color="#ffffff" />
          </div>

          <AnimatePresence>
            {!effectiveCollapsed && (
              <motion.div
                key="appname"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <h2
                  style={{
                    fontSize: '18px',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.5px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {APP_NAME}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FIXED: Mobile close button - style واضح */}
        {mobileOpen && (
          <button
            onClick={() => dispatch(closeMobileSidebar())}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: 'var(--border-radius-sm)',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          padding: effectiveCollapsed ? '16px 8px' : '16px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          overflowY: 'auto',
        }}
      >
        <AnimatePresence>
          {!effectiveCollapsed && (
            <motion.span
              key="menu-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                padding: '0 16px',
                marginBottom: '8px',
                display: 'block',
              }}
            >
              Menu
            </motion.span>
          )}
        </AnimatePresence>

        {navItems.map((item) => (
          <SidebarItem
            key={item.id}
            {...item}
            collapsed={effectiveCollapsed}
            onClick={() => {
              if (mobileOpen) dispatch(closeMobileSidebar());
            }}
          />
        ))}
      </nav>

      {/* Collapse Toggle - Desktop only */}
      <div
        style={{
          padding: effectiveCollapsed ? '12px 8px' : '12px',
          borderTop: '1px solid var(--border-color)',
        }}
        className="desktop-collapse-btn"
      >
        <button
          onClick={() => dispatch(toggleSidebar())}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: effectiveCollapsed ? 'center' : 'flex-start',
            gap: '12px',
            width: '100%',
            padding: '10px 16px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-tertiary)',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--bg-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          {effectiveCollapsed ? (
            <ChevronRight size={18} />
          ) : (
            <>
              <ChevronLeft size={18} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>

      {/* User Section */}
      <div
        style={{
          padding: effectiveCollapsed ? '16px 8px' : '16px',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: effectiveCollapsed ? '8px' : '10px',
            borderRadius: 'var(--border-radius-sm)',
            justifyContent: effectiveCollapsed ? 'center' : 'flex-start',
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {getInitials(
              currentUser.name.split(' ')[0],
              currentUser.name.split(' ')[1]
            )}
          </div>

          <AnimatePresence>
            {!effectiveCollapsed && (
              <motion.div
                key="user-info"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}
              >
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentUser.name}
                </p>
                <p
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-tertiary)',
                  }}
                >
                  {currentUser.role}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!effectiveCollapsed && (
              <motion.button
                key="logout-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                // FIXED: Logout بيعمل حاجة فعلاً
                onClick={() => {
                  localStorage.removeItem('auth_token');
                  navigate('/');
                  window.location.reload();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '30px',
                  height: '30px',
                  borderRadius: 'var(--border-radius-xs)',
                  color: 'var(--text-tertiary)',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--danger-50)';
                  e.currentTarget.style.color = 'var(--danger-500)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-tertiary)';
                }}
                title="Logout"
              >
                <LogOut size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarWidth }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          height: '100vh',
          background: 'var(--bg-primary)',
          borderRight: '1px solid var(--border-color)',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        className="desktop-sidebar"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Overlay + Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => dispatch(closeMobileSidebar())}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'var(--overlay)',
                zIndex: 199,
                backdropFilter: 'blur(2px)',
              }}
            />
            <motion.aside
              key="mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: 'var(--sidebar-width)',
                height: '100vh',
                background: 'var(--bg-primary)',
                zIndex: 200,
                boxShadow: 'var(--shadow-xl)',
                overflowY: 'auto',
              }}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-sidebar {
            display: none !important;
          }
          .desktop-collapse-btn {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-overlay,
          .mobile-sidebar {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;