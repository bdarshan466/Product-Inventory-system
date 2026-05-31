export interface Category {
  _id: string;
  name: string;
}

export interface Product {
  _id: string;
  name: string;
  description?: string;
  quantity: number;
  categories: Category[];
  status?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: ApiMeta;
}

export interface ProductQueryParams {
  search?: string;
  categories?: string;
  page?: number;
  limit?: number;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  quantity: number;
  categories: string[];
}

export interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string>;
}

export interface RtkQueryError {
  status?: number;
  data?: ApiErrorResponse;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}
