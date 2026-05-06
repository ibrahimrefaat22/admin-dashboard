// ============================================
// UI TYPES - FIXED
// ============================================

export type Theme = 'light' | 'dark';

export interface Notification {
  id: number;
  type: 'order' | 'user' | 'alert' | 'payment' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar: string | null;
}

export interface UIState {
  theme: Theme;
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  notifications: Notification[];
  globalLoading: boolean;
  currentUser: CurrentUser;
}

// Component Types
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'success'
  | 'warning'
  | 'ghost'
  | 'outline';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeVariant =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'gray';

export interface TableColumn<T> {
  key: string;
  header: string;
  width?: string;
  sortable?: boolean;
  render?: (item: T, index: number) => React.ReactNode;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footer?: React.ReactNode;
}

// Navigation
export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
}

// ─── FIXED: value is now optional ───────────
export interface ChartDataPoint {
  name: string;
  value?: number;
  [key: string]: string | number | undefined;
}

// Stats Card
export interface StatCard {
  id: string;
  title: string;
  value: number | string;
  change: number;
  icon: string;
  color: string;
  prefix?: string;
  suffix?: string;
}