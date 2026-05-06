// ============================================
// PRODUCTS SLICE - FIXED
// ============================================

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { productService } from '../../services/productService';
import type {
  Product,
  ProductFormData,
  ProductsState,
  ProductsQueryParams,
} from '../../types';
import type { RootState } from '../index';

// ─── Async Thunks ───────────────────────────

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params: ProductsQueryParams | undefined, { rejectWithValue }) => {
    try {
      return await productService.getProducts(params);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to fetch products'
      );
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: number, { rejectWithValue }) => {
    try {
      return await productService.getProduct(id);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to fetch product'
      );
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (data: ProductFormData, { rejectWithValue }) => {
    try {
      return await productService.createProduct(data);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to create product'
      );
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async (
    { id, data }: { id: number; data: Partial<ProductFormData> },
    { rejectWithValue }
  ) => {
    try {
      const result = await productService.updateProduct(id, data);
      return { ...result, id };
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to update product'
      );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: number, { rejectWithValue }) => {
    try {
      await productService.deleteProduct(id);
      return id;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to delete product'
      );
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await productService.getCategories();
    } catch {
      return rejectWithValue('Failed to fetch categories');
    }
  }
);

// ─── Initial State ───────────────────────────

const initialState: ProductsState = {
  items: [],
  selectedProduct: null,
  categories: [],
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  searchQuery: '',
  selectedCategory: '',
  sortBy: 'id',
  sortOrder: 'asc',
  status: 'idle',
  error: null,
  // FIXED: status منفصل للـ selectedProduct
  selectedProductStatus: 'idle',
  createStatus: 'idle',
  updateStatus: 'idle',
  deleteStatus: 'idle',
};

// ─── Slice ───────────────────────────────────

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
      state.currentPage = 1;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setSortBy(state, action: PayloadAction<string>) {
      state.sortBy = action.payload;
    },
    setSortOrder(state, action: PayloadAction<'asc' | 'desc'>) {
      state.sortOrder = action.payload;
    },
    clearSelectedProduct(state) {
      state.selectedProduct = null;
      state.selectedProductStatus = 'idle';
    },
    clearError(state) {
      state.error = null;
    },
    resetCreateStatus(state) {
      state.createStatus = 'idle';
    },
    resetUpdateStatus(state) {
      state.updateStatus = 'idle';
    },
    resetDeleteStatus(state) {
      state.deleteStatus = 'idle';
    },
    addProductLocal(state, action: PayloadAction<Product>) {
      state.items.unshift(action.payload);
      state.totalCount += 1;
    },
    updateProductLocal(
      state,
      action: PayloadAction<Partial<Product> & { id: number }>
    ) {
      const idx = state.items.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...action.payload };
      }
    },
    removeProductLocal(state, action: PayloadAction<number>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
      state.totalCount = Math.max(0, state.totalCount - 1);
    },
  },
  extraReducers: (builder) => {
    // ── Fetch Products ──
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.totalCount = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });

    // ── FIXED: Fetch Product By ID - status منفصل ──
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.selectedProductStatus = 'loading';
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProductStatus = 'succeeded';
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.selectedProductStatus = 'failed';
        state.error = action.payload as string;
      });

    // ── Create Product ──
    builder
      .addCase(createProduct.pending, (state) => {
        state.createStatus = 'loading';
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        state.items.unshift(action.payload);
        state.totalCount += 1;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.error = action.payload as string;
      });

    // ── Update Product ──
    builder
      .addCase(updateProduct.pending, (state) => {
        state.updateStatus = 'loading';
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded';
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx] = { ...state.items[idx], ...action.payload };
        }
        if (state.selectedProduct?.id === action.payload.id) {
          state.selectedProduct = {
            ...state.selectedProduct,
            ...action.payload,
          };
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.updateStatus = 'failed';
        state.error = action.payload as string;
      });

    // ── Delete Product ──
    builder
      .addCase(deleteProduct.pending, (state) => {
        state.deleteStatus = 'loading';
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        state.items = state.items.filter((p) => p.id !== action.payload);
        state.totalCount = Math.max(0, state.totalCount - 1);

        // FIXED: تعديل الصفحة لو اتشالت كل items فيها
        const maxPage = Math.ceil(state.totalCount / state.pageSize);
        if (state.currentPage > maxPage && maxPage > 0) {
          state.currentPage = maxPage;
        }
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.payload as string;
      });

    // ── Fetch Categories ──
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
    });
  },
});

// ─── Actions ─────────────────────────────────

export const {
  setCurrentPage,
  setPageSize,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setSortOrder,
  clearSelectedProduct,
  clearError,
  resetCreateStatus,
  resetUpdateStatus,
  resetDeleteStatus,
  addProductLocal,
  updateProductLocal,
  removeProductLocal,
} = productsSlice.actions;

// ─── Selectors ───────────────────────────────

export const selectProducts = (state: RootState): Product[] =>
  state.products.items;
export const selectSelectedProduct = (state: RootState) =>
  state.products.selectedProduct;
export const selectProductsStatus = (state: RootState) =>
  state.products.status;
// FIXED: selector للـ selectedProduct status منفصل
export const selectSelectedProductStatus = (state: RootState) =>
  state.products.selectedProductStatus;
export const selectProductsError = (state: RootState) =>
  state.products.error;
export const selectProductsTotal = (state: RootState) =>
  state.products.totalCount;
export const selectCurrentPage = (state: RootState) =>
  state.products.currentPage;
export const selectPageSize = (state: RootState) =>
  state.products.pageSize;
export const selectSearchQuery = (state: RootState) =>
  state.products.searchQuery;
export const selectSelectedCategory = (state: RootState) =>
  state.products.selectedCategory;
export const selectCategories = (state: RootState) =>
  state.products.categories;
export const selectCreateStatus = (state: RootState) =>
  state.products.createStatus;
export const selectUpdateStatus = (state: RootState) =>
  state.products.updateStatus;
export const selectDeleteStatus = (state: RootState) =>
  state.products.deleteStatus;

export default productsSlice.reducer;