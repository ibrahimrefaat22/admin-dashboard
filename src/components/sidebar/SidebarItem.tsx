// ============================================
// SIDEBAR ITEM - FIXED
// ============================================

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  type LucideIcon,
} from 'lucide-react';

interface SidebarItemProps {
  id: string;
  label: string;
  path: string;
  icon: string;
  collapsed: boolean;
  badge?: number;
  onClick?: () => void;
}

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
};

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  path,
  icon,
  collapsed,
  badge,
  onClick,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname === path;
  const IconComponent = iconMap[icon] || LayoutDashboard;

  const handleClick = (): void => {
    navigate(path);
    onClick?.();
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ x: collapsed ? 0 : 4 }}
      whileTap={{ scale: 0.98 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        width: '100%',
        padding: collapsed ? '12px' : '10px 16px',
        borderRadius: 'var(--border-radius-sm)',
        background: isActive
          ? 'linear-gradient(135deg, var(--primary-500), var(--primary-600))'
          : 'transparent',
        color: isActive ? '#ffffff' : 'var(--text-secondary)',
        fontSize: '14px',
        fontWeight: isActive ? 600 : 500,
        cursor: 'pointer',
        transition: 'var(--transition-fast)',
        position: 'relative',
        justifyContent: collapsed ? 'center' : 'flex-start',
        border: 'none',
        outline: 'none',
        textAlign: 'left',
        boxShadow: isActive ? '0 2px 8px rgba(59, 130, 246, 0.3)' : 'none',
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'var(--bg-hover)';
          e.currentTarget.style.color = 'var(--text-primary)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }
      }}
      title={collapsed ? label : undefined}
    >
      <IconComponent size={20} style={{ flexShrink: 0 }} />

      {/* FIXED: AnimatePresence عشان exit animation تشتغل */}
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            key="label"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              flex: 1,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Badge */}
      <AnimatePresence>
        {!collapsed && badge !== undefined && badge > 0 && (
          <motion.span
            key="badge"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            style={{
              minWidth: '20px',
              height: '20px',
              borderRadius: '10px',
              background: isActive
                ? 'rgba(255,255,255,0.25)'
                : 'var(--danger-500)',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 6px',
            }}
          >
            {badge > 99 ? '99+' : badge}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default SidebarItem;