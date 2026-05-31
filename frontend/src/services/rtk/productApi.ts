import { baseApi } from '@/services/rtk/baseApi';
import type {
  Category,
  CreateProductDto,
  PaginatedResponse,
  Product,
  ProductQueryParams,
} from '@/types';

interface BackendProduct {
  _id: string;
  name: string;
  description?: string;
  quantity: number;
  category?: Category[];
  categories?: Category[];
  status?: string;
  createdAt: string;
  updatedAt?: string;
}

interface BackendProductsResponse {
  results: BackendProduct[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}

const mapProduct = (product: BackendProduct): Product => ({
  _id: product._id,
  name: product.name,
  description: product.description,
  quantity: product.quantity,
  categories: product.category ?? product.categories ?? [],
  status: product.status,
  createdAt: product.createdAt,
  updatedAt: product.updatedAt,
});

const emptyPaginatedResponse = (
  page = 1,
  limit = 10,
): PaginatedResponse<Product> => ({
  data: [],
  meta: {
    page,
    limit,
    total: 0,
    totalPages: 0,
  },
});

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<PaginatedResponse<Product>, ProductQueryParams>({
      async queryFn(params, _api, _extraOptions, baseQuery) {
        const page = params.page ?? 1;
        const limit = params.limit ?? 10;

        const result = await baseQuery({
          url: '/product',
          params: {
            keyword: params.search?.trim() || undefined,
            categories: params.categories || undefined,
            page,
            limit,
          },
        });

        if (result.error) {
          if (result.error.status === 404) {
            return { data: emptyPaginatedResponse(page, limit) };
          }
          return { error: result.error };
        }

        const response = result.data as BackendProductsResponse;

        return {
          data: {
            data: response.results.map(mapProduct),
            meta: {
              page: response.page,
              limit: response.limit,
              total: response.totalResults,
              totalPages: response.totalPages,
            },
          },
        };
      },
      providesTags: ['Product'],
    }),
    createProduct: builder.mutation<Product, CreateProductDto>({
      query: (body) => ({
        url: '/product',
        method: 'POST',
        data: {
          name: body.name,
          description: body.description ?? '',
          quantity: body.quantity,
          category: body.categories,
        },
      }),
      transformResponse: (response: BackendProduct) => mapProduct(response),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/product/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useCreateProductMutation,
  useDeleteProductMutation,
} = productApi;
