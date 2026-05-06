// ============================================
// API BASE CONFIGURATION - FIXED import.meta.env
// ============================================

import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
  type AxiosError,
} from 'axios';
import { API_BASE_URL } from '../utils/constants';

const isDev = (): boolean => {
  try {
    return import.meta.env.DEV === true;
  } catch {
    return false;
  }
};

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (isDev()) {
      console.log(
        `📡 [API] ${config.method?.toUpperCase()} ${config.url}`,
        config.params ?? ''
      );
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('❌ [API] Request Error:', error.message);
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    if (isDev()) {
      console.log(
        `✅ [API] ${response.config.method?.toUpperCase()} ${response.config.url} → ${response.status}`
      );
    }
    return response;
  },
  (error: AxiosError<{ message?: string }>) => {
    if (error.response) {
      const { status, data } = error.response;
      const message = data?.message ?? 'An error occurred';

      switch (status) {
        case 401: console.error('🔒 Unauthorized'); break;
        case 403: console.error('🚫 Forbidden'); break;
        case 404: console.error('🔍 Not Found'); break;
        case 429: console.error('⏳ Rate Limited'); break;
        case 500: console.error('💥 Server Error'); break;
        default:  console.error(`❌ Error ${status}: ${message}`);
      }
    } else if (error.request) {
      console.error('🌐 Network Error - No response received');
    } else {
      console.error('⚠️ Request setup error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default api;