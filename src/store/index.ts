// ============================================
// REDUX STORE - FIXED
// ============================================

import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import ordersReducer from './slices/ordersSlice';
import usersReducer from './slices/usersSlice';
import uiReducer from './slices/uiSlice';

const isDev = (): boolean => {
  try {
    return import.meta.env.DEV === true;
  } catch {
    return false;
  }
};

const store = configureStore({
  reducer: {
    products: productsReducer,
    orders: ordersReducer,
    users: usersReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // FIXED: شيلنا persist actions لأننا مش بنستخدم redux-persist
        // وأضفنا ignoredPaths للـ notifications اللي فيها dates
        ignoredPaths: ['ui.notifications'],
      },
    }),
  devTools: isDev(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;