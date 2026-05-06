// ============================================
// APPLICATION CONSTANTS
// ============================================

import type { NavItem, OrderStatus } from '../types';

// App Info
export const APP_NAME: string = 'TechAdmin Pro';
export const APP_VERSION: string = '2.0.0';

// API
export const API_BASE_URL: string = 'https://dummyjson.com';

// Pagination
export const DEFAULT_PAGE_SIZE: number = 10;
export const PAGE_SIZE_OPTIONS: number[] = [5, 10, 25, 50];

// Order Statuses
export const ORDER_STATUSES: Record<string, OrderStatus> = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
};

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string }
> = {
  pending: {
    label: 'Pending',
    color: '#d97706',
    bgColor: 'var(--warning-50)',
  },
  processing: {
    label: 'Processing',
    color: '#2563eb',
    bgColor: 'var(--info-50)',
  },
  shipped: {
    label: 'Shipped',
    color: '#7c3aed',
    bgColor: '#f5f3ff',
  },
  delivered: {
    label: 'Delivered',
    color: '#16a34a',
    bgColor: 'var(--success-50)',
  },
  cancelled: {
    label: 'Cancelled',
    color: '#dc2626',
    bgColor: 'var(--danger-50)',
  },
  refunded: {
    label: 'Refunded',
    color: '#6b7280',
    bgColor: 'var(--gray-50)',
  },
};

// Navigation
export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', path: '/', icon: 'LayoutDashboard' },
  { id: 'products', label: 'Products', path: '/products', icon: 'Package' },
  { id: 'orders', label: 'Orders', path: '/orders', icon: 'ShoppingCart' },
  { id: 'users', label: 'Users', path: '/users', icon: 'Users' },
  { id: 'analytics', label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
  { id: 'settings', label: 'Settings', path: '/settings', icon: 'Settings' },
];

// Chart Colors
export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  pink: '#ec4899',
  teal: '#14b8a6',
  orange: '#f97316',
  indigo: '#6366f1',
  cyan: '#06b6d4',
} as const;

export const CHART_PALETTE: string[] = [
  '#3b82f6', '#22c55e', '#f59e0b', '#ef4444',
  '#8b5cf6', '#ec4899', '#14b8a6', '#f97316',
  '#6366f1', '#06b6d4',
];

// Themes
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: 'dashboard_theme',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
  USER_PROFILE: 'user_profile',
} as const;