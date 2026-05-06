// ============================================
// ORDER TYPES
// ============================================

import type { LoadingStatus } from './product';

export interface OrderProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail?: string;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod =
  | 'Credit Card'
  | 'PayPal'
  | 'Bank Transfer'
  | 'Cash on Delivery';

export interface Order {
  id: number;
  orderId: string;
  userId: number;
  customerName: string;
  customerEmail: string;
  customerAvatar?: string;
  products: OrderProduct[];
  total: number;
  discountedTotal: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
  totalProducts: number;
  totalQuantity: number;
}

export interface OrdersApiResponse {
  orders: Order[];
  total: number;
  skip: number;
  limit: number;
}

export interface OrdersQueryParams {
  limit?: number;
  skip?: number;
  status?: OrderStatus | 'all';
}

export interface OrdersState {
  items: Order[];
  selectedOrder: Order | null;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  statusFilter: OrderStatus | 'all';
  searchQuery: string;
  status: LoadingStatus;
  error: string | null;
  updateStatus: LoadingStatus;
}