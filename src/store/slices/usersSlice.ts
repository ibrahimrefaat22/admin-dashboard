// ============================================
// USERS SLICE - FIXED
// ============================================

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { userService } from '../../services/userService';
import type { User, UsersState, UsersQueryParams } from '../../types';
import type { RootState } from '../index';

// ─── Async Thunks ───────────────────────────

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (params: UsersQueryParams | undefined, { rejectWithValue }) => {
    try {
      return await userService.getUsers(params);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? 'Failed to fetch users'
      );
    }
  }
);

export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (id: number, { rejectWithValue }) => {
    try {
      return await userService.getUser(id);
    } catch {
      return rejectWithValue('Failed to fetch user');
    }
  }
);

export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (id: number, { rejectWithValue }) => {
    try {
      await userService.deleteUser(id);
      return id;
    } catch {
      return rejectWithValue('Failed to delete user');
    }
  }
);

// ─── Initial State ───────────────────────────

const initialState: UsersState = {
  items: [],
  selectedUser: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  searchQuery: '',
  status: 'idle',
  error: null,
  deleteStatus: 'idle',
};

// ─── Slice ───────────────────────────────────

const usersSlice = createSlice({
  name: 'users',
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
    setSelectedUser(state, action: PayloadAction<User | null>) {
      state.selectedUser = action.payload;
    },
    clearSelectedUser(state) {
      state.selectedUser = null;
    },
    clearError(state) {
      state.error = null;
    },
    resetDeleteStatus(state) {
      state.deleteStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    // ── Fetch Users ──
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.users;
        state.totalCount = action.payload.total;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });

    // ── Fetch User By ID ──
    builder.addCase(fetchUserById.fulfilled, (state, action) => {
      state.selectedUser = action.payload;
    });

    // ── Delete User ──
    builder
      .addCase(deleteUser.pending, (state) => {
        state.deleteStatus = 'loading';
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        state.items = state.items.filter((u) => u.id !== action.payload);
        state.totalCount = Math.max(0, state.totalCount - 1);

        // FIXED: تعديل الصفحة لو اتشالت كل items فيها
        const maxPage = Math.ceil(state.totalCount / state.pageSize);
        if (state.currentPage > maxPage && maxPage > 0) {
          state.currentPage = maxPage;
        }
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.payload as string;
      });
  },
});

// ─── Actions ─────────────────────────────────

export const {
  setCurrentPage,
  setPageSize,
  setSearchQuery,
  setSelectedUser,
  clearSelectedUser,
  clearError,
  resetDeleteStatus,
} = usersSlice.actions;

// ─── Selectors ───────────────────────────────

export const selectUsers = (state: RootState): User[] =>
  state.users.items;

export const selectUsersStatus = (state: RootState) =>
  state.users.status;

export const selectUsersError = (state: RootState) =>
  state.users.error;

export const selectUsersTotal = (state: RootState) =>
  state.users.totalCount;

export const selectUsersCurrentPage = (state: RootState) =>
  state.users.currentPage;

export const selectUsersPageSize = (state: RootState) =>
  state.users.pageSize;

export const selectUsersSearchQuery = (state: RootState) =>
  state.users.searchQuery;

export const selectSelectedUser = (state: RootState) =>
  state.users.selectedUser;

export const selectUserDeleteStatus = (state: RootState) =>
  state.users.deleteStatus;

export default usersSlice.reducer;