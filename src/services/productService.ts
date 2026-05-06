// ============================================
// PRODUCT SERVICE
// ============================================

import api from './api';
import type { Product, ProductFormData, ProductsApiResponse, ProductsQueryParams } from '../types';

const ENDPOINT = '/products';

export const productService = {
  getProducts: async (params: ProductsQueryParams = {}): Promise<ProductsApiResponse> => {
    const { limit = 10, skip = 0, search = '', sortBy, order } = params;

    if (search) {
      const response = await api.get<ProductsApiResponse>(`${ENDPOINT}/search`, {
        params: { q: search, limit, skip },
      });
      return response.data;
    }

    const queryParams: Record<string, string | number> = { limit, skip };
    if (sortBy) queryParams.sortBy = sortBy;
    if (order) queryParams.order = order;

    const response = await api.get<ProductsApiResponse>(ENDPOINT, {
      params: queryParams,
    });
    return response.data;
  },

  getProduct: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`${ENDPOINT}/${id}`);
    return response.data;
  },

  getProductsByCategory: async (
    category: string,
    params: ProductsQueryParams = {}
  ): Promise<ProductsApiResponse> => {
    const { limit = 10, skip = 0 } = params;
    const response = await api.get<ProductsApiResponse>(
      `${ENDPOINT}/category/${category}`,
      { params: { limit, skip } }
    );
    return response.data;
  },

  getCategories: async (): Promise<string[]> => {
    const response = await api.get<string[]>(`${ENDPOINT}/category-list`);
    return response.data;
  },

  createProduct: async (data: ProductFormData): Promise<Product> => {
    const response = await api.post<Product>(`${ENDPOINT}/add`, data);
    return response.data;
  },

  updateProduct: async (id: number, data: Partial<ProductFormData>): Promise<Product> => {
    const response = await api.put<Product>(`${ENDPOINT}/${id}`, data);
    return response.data;
  },

  deleteProduct: async (id: number): Promise<Product> => {
    const response = await api.delete<Product>(`${ENDPOINT}/${id}`);
    return response.data;
  },
};