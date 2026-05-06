// ============================================
// ORDER SERVICE - FIXED
// ============================================

import api from './api';
import type {
  Order,
  OrderStatus,
  OrdersApiResponse,
  PaymentMethod,
} from '../types';

const ENDPOINT = '/carts';

interface CartApiResponse {
  carts: CartItem[];
  total: number;
  skip: number;
  limit: number;
}

interface CartItem {
  id: number;
  userId: number;
  products: Array<{
    id: number;
    title: string;
    price: number;
    quantity: number;
    total: number;
    discountPercentage: number;
    discountedTotal: number;
    thumbnail?: string;
  }>;
  total: number;
  discountedTotal: number;
  totalProducts: number;
  totalQuantity: number;
}

// ─── Static Data ─────────────────────────────

const CUSTOMER_FIRST_NAMES = [
  'Emma', 'James', 'Sophia', 'Liam', 'Olivia',
  'Noah', 'Ava', 'Mason', 'Isabella', 'Ethan',
  'Mia', 'Logan', 'Charlotte', 'Lucas', 'Amelia',
  'Oliver', 'Harper', 'Elijah', 'Evelyn', 'Aiden',
];

const CUSTOMER_LAST_NAMES = [
  'Wilson', 'Brown', 'Garcia', 'Martinez', 'Johnson',
  'Davis', 'Anderson', 'Thomas', 'Taylor', 'White',
  'Harris', 'Martin', 'Jackson', 'Thompson', 'Moore',
  'Allen', 'Young', 'King', 'Scott', 'Green',
];

const PAYMENT_METHODS: PaymentMethod[] = [
  'Credit Card',
  'PayPal',
  'Bank Transfer',
  'Cash on Delivery',
];

const STATUS_LIST: OrderStatus[] = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'refunded',
];

const SHIPPING_ADDRESSES = [
  '123 Market St, San Francisco, CA 94105',
  '456 Oak Ave, New York, NY 10001',
  '789 Pine Rd, Chicago, IL 60601',
  '321 Elm St, Houston, TX 77001',
  '654 Maple Dr, Phoenix, AZ 85001',
  '987 Cedar Ln, Philadelphia, PA 19101',
  '147 Birch Blvd, San Antonio, TX 78201',
  '258 Walnut Way, San Diego, CA 92101',
  '369 Spruce St, Dallas, TX 75201',
  '741 Willow Ave, San Jose, CA 95101',
];

// ─── Helper ───────────────────────────────────

// FIXED: استخدمنا deterministic values بدل Math.random()
const cartToOrder = (cart: CartItem, index: number): Order => {
  const firstNameIndex = (cart.userId * 3) % CUSTOMER_FIRST_NAMES.length;
  const lastNameIndex = (cart.userId * 7) % CUSTOMER_LAST_NAMES.length;
  const firstName = CUSTOMER_FIRST_NAMES[firstNameIndex];
  const lastName = CUSTOMER_LAST_NAMES[lastNameIndex];
  const customerName = `${firstName} ${lastName}`;

  // FIXED: deterministic date بدل random
  const baseDate = new Date();
  const dayOffset = (index * 3 + (cart.id % 5));
  baseDate.setDate(baseDate.getDate() - dayOffset);

  return {
    id: cart.id,
    orderId: `ORD-${String(cart.id).padStart(5, '0')}`,
    userId: cart.userId,
    customerName,
    customerEmail: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
    customerAvatar: `https://i.pravatar.cc/150?u=${cart.userId}`,
    products: cart.products,
    total: cart.total,
    discountedTotal: cart.discountedTotal,
    status: STATUS_LIST[index % STATUS_LIST.length],
    paymentMethod: PAYMENT_METHODS[index % PAYMENT_METHODS.length],
    shippingAddress: SHIPPING_ADDRESSES[index % SHIPPING_ADDRESSES.length],
    createdAt: baseDate.toISOString(),
    updatedAt: new Date().toISOString(),
    totalProducts: cart.totalProducts,
    totalQuantity: cart.totalQuantity,
  };
};

// ─── Service ──────────────────────────────────

export const orderService = {
  getOrders: async (
    params: { limit?: number; skip?: number } = {}
  ): Promise<OrdersApiResponse> => {
    const { limit = 10, skip = 0 } = params;
    const response = await api.get<CartApiResponse>(ENDPOINT, {
      params: { limit, skip },
    });

    const orders = response.data.carts.map((cart, index) =>
      cartToOrder(cart, skip + index)
    );

    return {
      orders,
      total: response.data.total,
      skip: response.data.skip,
      limit: response.data.limit,
    };
  },

  getOrder: async (id: number): Promise<Order> => {
    const response = await api.get<CartItem>(`${ENDPOINT}/${id}`);
    return cartToOrder(response.data, id);
  },

  getOrdersByUser: async (userId: number): Promise<Order[]> => {
    const response = await api.get<CartApiResponse>(
      `${ENDPOINT}/user/${userId}`
    );
    return response.data.carts.map((cart, index) =>
      cartToOrder(cart, index)
    );
  },

  updateOrderStatus: async (
    id: number,
    status: OrderStatus
  ): Promise<{ id: number; status: OrderStatus; updatedAt: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      id,
      status,
      updatedAt: new Date().toISOString(),
    };
  },
};