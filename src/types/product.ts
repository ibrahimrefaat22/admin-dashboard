// ============================================
// PRODUCT TYPES
// ============================================

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
  sku?: string;
  weight?: number;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  minimumOrderQuantity?: number;
}

export interface ProductFormData {
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductsQueryParams {
  limit?: number;
  skip?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface ProductsState {
  items: Product[];
  selectedProduct: Product | null;
  categories: string[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  status: LoadingStatus;
  error: string | null;
  selectedProductStatus: LoadingStatus; // ← أضف السطر ده
  createStatus: LoadingStatus;
  updateStatus: LoadingStatus;
  deleteStatus: LoadingStatus;
}

export type LoadingStatus = 'idle' | 'loading' | 'succeeded' | 'failed';