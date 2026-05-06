// ============================================
// UI SLICE - FIXED
// ============================================

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Theme, CurrentUser, UIState } from '../../types';
// FIXED: rename لتجنب conflict مع Web API Notification
import type { Notification as AppNotification } from '../../types';
import { STORAGE_KEYS, THEMES } from '../../utils/constants';
import type { RootState } from '../index';

// ─── Helpers ─────────────────────────────────

const getInitialTheme = (): Theme => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null;
    if (stored === 'light' || stored === 'dark') return stored;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return THEMES.DARK as Theme;
    }
  } catch {
    // localStorage غير متاح
  }
  return THEMES.LIGHT as Theme;
};

const getInitialSidebarState = (): boolean => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED);
    return stored ? (JSON.parse(stored) as boolean) : false;
  } catch {
    return false;
  }
};

// ─── Initial State ───────────────────────────

const initialState: UIState = {
  theme: getInitialTheme(),
  sidebarCollapsed: getInitialSidebarState(),
  sidebarMobileOpen: false,
  notifications: [
    {
      id: 1,
      type: 'order',
      title: 'New order received',
      message: 'Order #ORD-00145 placed by Emma Wilson',
      time: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 2,
      type: 'user',
      title: 'New user registered',
      message: 'John Doe just created an account',
      time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 3,
      type: 'alert',
      title: 'Low stock alert',
      message: 'iPhone 15 Pro has only 3 units left',
      time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 4,
      type: 'payment',
      title: 'Payment received',
      message: '$2,450 payment confirmed for ORD-00142',
      time: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
    {
      id: 5,
      type: 'system',
      title: 'System update',
      message: 'Dashboard v2.0 has been deployed',
      time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
  ],
  globalLoading: false,
  currentUser: {
    id: 1,
    name: 'Alex Johnson',
    email: 'alex.johnson@techadmin.com',
    role: 'Super Admin',
    avatar: null,
  },
};

// ─── Slice ───────────────────────────────────

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // FIXED: شيلنا localStorage و DOM manipulation من الـ reducers
    // ودينا للـ useTheme hook
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },

    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
    },

    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      // localStorage هنا مقبول لأنه مش DOM manipulation
      try {
        localStorage.setItem(
          STORAGE_KEYS.SIDEBAR_COLLAPSED,
          JSON.stringify(state.sidebarCollapsed)
        );
      } catch {
        // ignore
      }
    },

    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
      try {
        localStorage.setItem(
          STORAGE_KEYS.SIDEBAR_COLLAPSED,
          JSON.stringify(action.payload)
        );
      } catch {
        // ignore
      }
    },

    toggleMobileSidebar(state) {
      state.sidebarMobileOpen = !state.sidebarMobileOpen;
    },

    closeMobileSidebar(state) {
      state.sidebarMobileOpen = false;
    },

    markNotificationRead(state, action: PayloadAction<number>) {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification) {
        notification.read = true;
      }
    },

    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },

    addNotification(
      state,
      action: PayloadAction<Omit<AppNotification, 'id' | 'read' | 'time'>>
    ) {
      state.notifications.unshift({
        id: Date.now(),
        read: false,
        time: new Date().toISOString(),
        ...action.payload,
      });
    },

    removeNotification(state, action: PayloadAction<number>) {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },

    clearAllNotifications(state) {
      state.notifications = [];
    },

    setGlobalLoading(state, action: PayloadAction<boolean>) {
      state.globalLoading = action.payload;
    },

    updateCurrentUser(state, action: PayloadAction<Partial<CurrentUser>>) {
      state.currentUser = { ...state.currentUser, ...action.payload };
    },
  },
});

// ─── Actions ─────────────────────────────────

export const {
  toggleTheme,
  setTheme,
  toggleSidebar,
  setSidebarCollapsed,
  toggleMobileSidebar,
  closeMobileSidebar,
  markNotificationRead,
  markAllNotificationsRead,
  addNotification,
  removeNotification,
  clearAllNotifications,
  setGlobalLoading,
  updateCurrentUser,
} = uiSlice.actions;

// ─── Selectors - FIXED: AppNotification بدل Notification ─────────────────

export const selectTheme = (state: RootState): Theme =>
  state.ui.theme;

export const selectSidebarCollapsed = (state: RootState): boolean =>
  state.ui.sidebarCollapsed;

export const selectSidebarMobileOpen = (state: RootState): boolean =>
  state.ui.sidebarMobileOpen;

// FIXED: استخدمنا AppNotification بدل Notification
export const selectNotifications = (state: RootState): AppNotification[] =>
  state.ui.notifications as AppNotification[];

export const selectUnreadCount = (state: RootState): number =>
  state.ui.notifications.filter((n) => !n.read).length;

export const selectGlobalLoading = (state: RootState): boolean =>
  state.ui.globalLoading;

export const selectCurrentUser = (state: RootState): CurrentUser =>
  state.ui.currentUser;

export default uiSlice.reducer;