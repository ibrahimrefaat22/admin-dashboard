// ============================================
// USER TYPES
// ============================================

import type { LoadingStatus } from './product';

export interface UserAddress {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  country: string;
}

export interface UserCompany {
  department: string;
  name: string;
  title: string;
}

export interface UserBank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  hair?: {
    color: string;
    type: string;
  };
  ip?: string;
  address: UserAddress;
  university?: string;
  company: UserCompany;
  role: string;
  bank?: UserBank;
}

export interface UsersApiResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export interface UsersQueryParams {
  limit?: number;
  skip?: number;
  search?: string;
}

export interface UsersState {
  items: User[];
  selectedUser: User | null;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  status: LoadingStatus;
  error: string | null;
  deleteStatus: LoadingStatus;
}