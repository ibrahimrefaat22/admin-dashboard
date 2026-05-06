// ============================================
// NAVBAR - FIXED
// ============================================

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Bell,
  Sun,
  Moon,
  Search,
  Check,
  ShoppingBag,
  UserPlus,
  AlertTriangle,
  CreditCard,
  Cpu,
  X,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import {
  toggleMobileSidebar,
  selectNotifications,
  selectUnreadCount,
  markNotificationRead,
  markAllNotificationsRead,
} from '../../store/slices/uiSlice';
import useTheme from '../../hooks/useTheme';
import { formatRelativeTime } from '../../utils/formatters';
import type { Notification as AppNotification } from '../../types';

// ─── Notification Maps ────────────────────────

const notificationIconMap: Record<string, React.ReactNode> = {
  order: <ShoppingBag size={16} />,
  user: <UserPlus size={16} />,
  alert: <AlertTriangle size={16} />,
  payment: <CreditCard size={16} />,
  system: <Cpu size={16} />,
};

const notificationColorMap: Record<string, string> = {
  order: 'var(--primary-500)',
  user: 'var(--success-500)',
  alert: 'var(--warning-500)',
  payment: '#8b5cf6',
  system: 'var(--gray-500)',
};

// ─── Component ────────────────────────────────

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotifications);
  const unreadCount = useAppSelector(selectUnreadCount);
  const { isDark, toggle } = useTheme();

  const [showNotifications, setShowNotifications] = useState(false);
  // FIXED: Search state مع input حقيقي
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent): void => {
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target as Node)
      ) {
        setShowSearch(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (showSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    } else {
      setSearchValue('');
    }
  }, [showSearch]);

  // Keyboard shortcut Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNotificationClick = (notif: AppNotification): void => {
    if (!notif.read) {
      dispatch(markNotificationRead(notif.id));
    }
  };

  return (
    <header
      style={{
        height: 'var(--navbar-height)',
        background: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* ── Left ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Mobile Menu */}
        <button
          onClick={() => dispatch(toggleMobileSidebar())}
          style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: '38px',
            height: '38px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
          className="mobile-menu-btn"
        >
          <Menu size={22} />
        </button>

        {/* FIXED: Search مع dropdown حقيقي */}
        <div ref={searchRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setShowSearch(!showSearch)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              borderRadius: 'var(--border-radius-sm)',
              background: 'var(--bg-secondary)',
              border: `1px solid ${showSearch ? 'var(--primary-400)' : 'var(--border-color)'}`,
              color: 'var(--text-tertiary)',
              fontSize: '13px',
              cursor: 'pointer',
              minWidth: '220px',
              transition: 'var(--transition-fast)',
            }}
            className="search-trigger"
          >
            <Search size={15} />
            <span>Search anything...</span>
            <kbd
              style={{
                marginLeft: 'auto',
                padding: '2px 6px',
                borderRadius: '4px',
                background: 'var(--bg-tertiary)',
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--text-tertiary)',
                border: '1px solid var(--border-color)',
              }}
            >
              ⌘K
            </kbd>
          </button>

          {/* FIXED: Search Dropdown حقيقي */}
          <AnimatePresence>
            {showSearch && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  width: '400px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-xl)',
                  zIndex: 100,
                  overflow: 'hidden',
                }}
              >
                {/* Search Input */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  <Search
                    size={16}
                    style={{ color: 'var(--primary-500)', flexShrink: 0 }}
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search products, orders, users..."
                    style={{
                      flex: 1,
                      fontSize: '14px',
                      color: 'var(--text-primary)',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                    }}
                  />
                  {searchValue && (
                    <button
                      onClick={() => setSearchValue('')}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'var(--bg-tertiary)',
                        color: 'var(--text-tertiary)',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <X size={11} />
                    </button>
                  )}
                </div>

                {/* Search Results / Empty */}
                <div style={{ padding: '12px 16px' }}>
                  {searchValue.trim() === '' ? (
                    <div>
                      <p
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: 'var(--text-tertiary)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          marginBottom: '8px',
                        }}
                      >
                        Quick Links
                      </p>
                      {[
                        { label: 'Products', path: '/products' },
                        { label: 'Orders', path: '/orders' },
                        { label: 'Users', path: '/users' },
                        { label: 'Analytics', path: '/analytics' },
                      ].map((item) => (
                        <button
                          key={item.path}
                          onClick={() => {
                            window.location.href = item.path;
                            setShowSearch(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            width: '100%',
                            padding: '8px 12px',
                            borderRadius: 'var(--border-radius-sm)',
                            fontSize: '13px',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                            transition: 'var(--transition-fast)',
                            marginBottom: '2px',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              'var(--bg-hover)';
                            e.currentTarget.style.color =
                              'var(--text-primary)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color =
                              'var(--text-secondary)';
                          }}
                        >
                          <Search size={14} />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--text-tertiary)',
                        textAlign: 'center',
                        padding: '16px 0',
                      }}
                    >
                      No results for{' '}
                      <strong style={{ color: 'var(--text-primary)' }}>
                        "{searchValue}"
                      </strong>
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: '8px 16px',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    gap: '12px',
                  }}
                >
                  {[
                    { key: 'ESC', label: 'Close' },
                    { key: '↵', label: 'Select' },
                  ].map((k) => (
                    <span
                      key={k.key}
                      style={{
                        fontSize: '11px',
                        color: 'var(--text-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <kbd
                        style={{
                          padding: '1px 5px',
                          borderRadius: '3px',
                          background: 'var(--bg-tertiary)',
                          border: '1px solid var(--border-color)',
                          fontSize: '11px',
                        }}
                      >
                        {k.key}
                      </kbd>
                      {k.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Right ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggle}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '38px',
            height: '38px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
          }}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun size={20} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon size={20} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: 'var(--border-radius-sm)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <Bell size={20} />
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: 'var(--danger-500)',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid var(--bg-primary)',
                  }}
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '380px',
                  maxHeight: '480px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-xl)',
                  overflow: 'hidden',
                  zIndex: 100,
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      Notifications
                    </h4>
                    {unreadCount > 0 && (
                      <p
                        style={{
                          fontSize: '12px',
                          color: 'var(--text-tertiary)',
                        }}
                      >
                        {unreadCount} unread
                      </p>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={() => dispatch(markAllNotificationsRead())}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        color: 'var(--primary-500)',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Check size={14} />
                      Mark all read
                    </button>
                  )}
                </div>

                {/* List */}
                <div style={{ overflowY: 'auto', maxHeight: '380px' }}>
                  {notifications.length === 0 ? (
                    <div
                      style={{
                        padding: '40px',
                        textAlign: 'center',
                        color: 'var(--text-tertiary)',
                        fontSize: '13px',
                      }}
                    >
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() =>
                          handleNotificationClick(
                            notif as AppNotification
                          )
                        }
                        style={{
                          display: 'flex',
                          gap: '14px',
                          padding: '14px 20px',
                          cursor: 'pointer',
                          borderBottom: '1px solid var(--border-light)',
                          background: notif.read
                            ? 'transparent'
                            : isDark
                            ? 'rgba(59,130,246,0.05)'
                            : 'rgba(59,130,246,0.03)',
                          transition: 'var(--transition-fast)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background =
                            'var(--bg-hover)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = notif.read
                            ? 'transparent'
                            : isDark
                            ? 'rgba(59,130,246,0.05)'
                            : 'rgba(59,130,246,0.03)';
                        }}
                      >
                        {/* Icon */}
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: `${notificationColorMap[notif.type]}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: notificationColorMap[notif.type],
                            flexShrink: 0,
                          }}
                        >
                          {notificationIconMap[notif.type]}
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p
                            style={{
                              fontSize: '13px',
                              fontWeight: notif.read ? 500 : 600,
                              color: 'var(--text-primary)',
                              marginBottom: '2px',
                            }}
                          >
                            {notif.title}
                          </p>
                          <p
                            style={{
                              fontSize: '12px',
                              color: 'var(--text-tertiary)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {notif.message}
                          </p>
                          <p
                            style={{
                              fontSize: '11px',
                              color: 'var(--text-muted)',
                              marginTop: '4px',
                            }}
                          >
                            {formatRelativeTime(notif.time)}
                          </p>
                        </div>

                        {/* Unread dot */}
                        {!notif.read && (
                          <div
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: 'var(--primary-500)',
                              flexShrink: 0,
                              marginTop: '6px',
                            }}
                          />
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .search-trigger { min-width: auto !important; }
          .search-trigger span,
          .search-trigger kbd { display: none !important; }
        }
        @media (max-width: 480px) {
          .search-trigger { display: none !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;