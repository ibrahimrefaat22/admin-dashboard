// ============================================
// ORDERS SLICE - FIXED
// ============================================

import {
  createSlice,
  createAsyncThunk,
  createSelector,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { orderService } from '../../services/orderService';
import type { Order, OrderStatus, OrdersState } from '../../types';
import type { RootState } from '../index';

// ─── Async Thunks ───────────────────────────

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (
    params: { limit?: number; skip?: number } | undefined,
    { rejectWithValue }
  ) => {
    try {
      return await orderService.getOrders(params);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to fetch orders'
      );
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchOrderById',
  async (id: number, { rejectWithValue }) => {
    try {
      return await orderService.getOrder(id);
    } catch {
      return rejectWithValue('Failed to fetch order');
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateOrderStatus',
  async (
    { id, status }: { id: number; status: OrderStatus },
    { rejectWithValue }
  ) => {
    try {
      return await orderService.updateOrderStatus(id, status);
    } catch {
      return rejectWithValue('Failed to update order status');
    }
  }
);

// ─── Initial State ───────────────────────────

const initialState: OrdersState = {
  items: [],
  selectedOrder: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  statusFilter: 'all',
  searchQuery: '',
  status: 'idle',
  error: null,
  updateStatus: 'idle',
};

// ─── Slice ───────────────────────────────────

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<OrderStatus | 'all'>) {
      state.statusFilter = action.payload;
      state.currentPage = 1;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSelectedOrder(state, action: PayloadAction<Order | null>) {
      state.selectedOrder = action.payload;
    },
    clearSelectedOrder(state) {
      state.selectedOrder = null;
    },
    clearError(state) {
      state.error = null;
    },
    resetUpdateStatus(state) {
      state.updateStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    // ── Fetch Orders ──
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.orders;
        state.totalCount = action.payload.total;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });

    // ── Fetch Order By ID ──
    builder.addCase(fetchOrderById.fulfilled, (state, action) => {
      state.selectedOrder = action.payload;
    });

    // ── Update Order Status ──
    builder
      .addCase(updateOrderStatus.pending, (state) => {
        state.updateStatus = 'loading';
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded';
        const idx = state.items.findIndex((o) => o.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx].status = action.payload.status;
          state.items[idx].updatedAt = action.payload.updatedAt;
        }
        if (state.selectedOrder?.id === action.payload.id) {
          state.selectedOrder.status = action.payload.status;
        }
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.updateStatus = 'failed';
        state.error = action.payload as string;
      });
  },
});

// ─── Actions ─────────────────────────────────

export const {
  setCurrentPage,
  setStatusFilter,
  setSearchQuery,
  setSelectedOrder,
  clearSelectedOrder,
  clearError,
  resetUpdateStatus,
} = ordersSlice.actions;

// ─── Base Selectors ───────────────────────────

export const selectOrders = (state: RootState): Order[] =>
  state.orders.items;

export const selectOrdersStatus = (state: RootState) =>
  state.orders.status;

export const selectOrdersError = (state: RootState) =>
  state.orders.error;

export const selectOrdersTotal = (state: RootState) =>
  state.orders.totalCount;

export const selectOrdersCurrentPage = (state: RootState) =>
  state.orders.currentPage;

export const selectOrdersPageSize = (state: RootState) =>
  state.orders.pageSize;

export const selectStatusFilter = (state: RootState) =>
  state.orders.statusFilter;

export const selectOrderSearchQuery = (state: RootState) =>
  state.orders.searchQuery;

export const selectSelectedOrder = (state: RootState) =>
  state.orders.selectedOrder;

export const selectOrderUpdateStatus = (state: RootState) =>
  state.orders.updateStatus;

// ─── FIXED: createSelector عشان نتجنب re-renders زيادة ──────────────────

const selectOrderItems = (state: RootState) => state.orders.items;
const selectOrderStatusFilter = (state: RootState) => state.orders.statusFilter;
const selectOrderSearchQueryRaw = (state: RootState) => state.orders.searchQuery;
const selectOrderCurrentPage = (state: RootState) => state.orders.currentPage;
const selectOrderPageSize = (state: RootState) => state.orders.pageSize;

// Filtered orders بدون pagination
export const selectFilteredOrders = createSelector(
  [selectOrderItems, selectOrderStatusFilter, selectOrderSearchQueryRaw],
  (items, statusFilter, searchQuery) => {
    let filtered = [...items];

    if (statusFilter !== 'all') {
      filtered = filtered.filter((o) => o.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (o) =>
          o.orderId.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
      );
    }

    return filtered;
  }
);

// FIXED: Paginated orders - الـ Table هياخد الـ slice الصح
export const selectPaginatedOrders = createSelector(
  [selectFilteredOrders, selectOrderCurrentPage, selectOrderPageSize],
  (filteredOrders, currentPage, pageSize) => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }
);

export default ordersSlice.reducer;