import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig, AxiosError } from 'axios';
import { createApi } from '@reduxjs/toolkit/query/react';
import api from '@/services/api';
import type { ApiErrorResponse } from '@/types';

interface AxiosBaseQueryArgs {
  url: string;
  method?: AxiosRequestConfig['method'];
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
}

type AxiosBaseQueryError = {
  status?: number;
  data?: ApiErrorResponse;
};

export const axiosBaseQuery =
  (): BaseQueryFn<AxiosBaseQueryArgs, unknown, AxiosBaseQueryError> =>
  async ({ url, method = 'GET', data, params }) => {
    try {
      const result = await api.request({ url, method, data, params });
      return { data: result.data };
    } catch (error) {
      const axiosError = error as AxiosError<ApiErrorResponse> | ApiErrorResponse;

      if ('response' in axiosError && axiosError.response) {
        return {
          error: {
            status: axiosError.response.status,
            data: axiosError.response.data,
          },
        };
      }

      if ('message' in axiosError) {
        return {
          error: {
            status: undefined,
            data: axiosError,
          },
        };
      }

      return {
        error: {
          status: undefined,
          data: { message: 'Something went wrong. Please try again.' },
        },
      };
    }
  };

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Product', 'Category'],
  endpoints: () => ({}),
});
