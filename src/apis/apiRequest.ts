// // src/api/apiRequest.ts
// import apiClient from "./apiClient";

// export const apiRequest = {
//   get: async <T>(
//     url: string,
//     params: Record<string, any> = {},
//     headers: Record<string, string> = {}
//   ): Promise<T> => {
//     const res = await apiClient.get<T>(url, { params, headers });
//     return res.data;
//   },

//   post: async <T>(
//     url: string,
//     body: Record<string, any> = {},
//     headers: Record<string, string> = {}
//   ): Promise<T> => {
//     const res = await apiClient.post<T>(url, body, { headers });
//     return res.data;
//   },

//   put: async <T>(
//     url: string,
//     body: Record<string, any> = {},
//     headers: Record<string, string> = {}
//   ): Promise<T> => {
//     const res = await apiClient.put<T>(url, body, { headers });
//     return res.data;
//   },

//   patch: async <T>(
//     url: string,
//     body: Record<string, any> = {},
//     headers: Record<string, string> = {}
//   ): Promise<T> => {
//     const res = await apiClient.patch<T>(url, body, { headers });
//     return res.data;
//   },

//   delete: async <T>(
//     url: string,
//     params: Record<string, any> = {},
//     headers: Record<string, string> = {}
//   ): Promise<T> => {
//     const res = await apiClient.delete<T>(url, { params, headers });
//     return res.data;
//   },
// };


// ...existing code...
import { type AxiosRequestConfig, type AxiosResponse } from "axios";
import apiClient from "./apiClient";
import type ApiResponse from "./apiResponse";
import { asyncHandler } from "./axiosHandler";
import ApiError from "./apiError";
type RequestOptions = {
  params?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number; // ms
  signal?: AbortSignal;
  // allow passing any other axios config if needed
  axiosConfig?: Partial<AxiosRequestConfig>;
};

// type ApiError = {
//   message: string;
//   status?: number;
//   data?: any;
//   code?: string;
//   isAxios?: boolean;
// };

// function normalizeAxiosError(err: unknown): ApiError {
//   if ((err as AxiosError).isAxiosError) {
//     const a = err as AxiosError;
//     return {
//       message: a.message,
//       status: a.response?.status,
//       data: a.response?.data,
//       code: a.code,
//       isAxios: true,
//     };
//   }
//   return { message: String((err as Error)?.message ?? err) };
// }

export const apiRequest = {
  get: async <T>(
    url: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T> | ApiError> => {
    const config: AxiosRequestConfig = {
      params: options.params,
      headers: options.headers,
      timeout: options.timeout,
      signal: options.signal,
      ...options.axiosConfig,
    };

    // Use asyncHandler
    return await asyncHandler<T>((): Promise<AxiosResponse<ApiResponse<T>>> =>
      apiClient.get<ApiResponse<T>>(url, config)
    );
  },

  post: async <T>(url: string, body: any = {}, options: RequestOptions = {}): Promise<ApiResponse<T> | ApiError> => {
    const config: AxiosRequestConfig = {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      timeout: options.timeout,
      signal: options.signal,
      ...options.axiosConfig,
    };
    return await asyncHandler<T>((): Promise<AxiosResponse<ApiResponse<T>>> =>
      apiClient.post<ApiResponse<T>>(url, body, config)
    );
  },

  put: async <T>(url: string, body: any = {}, options: RequestOptions = {}): Promise<ApiResponse<T> | ApiError> => {
    const config: AxiosRequestConfig = {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      timeout: options.timeout,
      signal: options.signal,
      ...options.axiosConfig,
    };
    return await asyncHandler<T>((): Promise<AxiosResponse<ApiResponse<T>>> =>
      apiClient.put<ApiResponse<T>>(url, body, config)
    );
  },

  patch: async <T>(url: string, body: any = {}, options: RequestOptions = {}): Promise<ApiResponse<T> | ApiError> => {
    const config: AxiosRequestConfig = {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      timeout: options.timeout,
      signal: options.signal,
      ...options.axiosConfig,
    };

    return await asyncHandler<T>((): Promise<AxiosResponse<ApiResponse<T>>> =>
      apiClient.patch<ApiResponse<T>>(url, body, config)
    );
  },

  delete: async <T>(url: string, options: RequestOptions = {}): Promise<ApiResponse<T> | ApiError> => {
    const config: AxiosRequestConfig = {
      params: options.params,
      headers: options.headers,
      timeout: options.timeout,
      signal: options.signal,
      ...options.axiosConfig,
    };

    return await asyncHandler<T>((): Promise<AxiosResponse<ApiResponse<T>>> =>
      apiClient.delete<ApiResponse<T>>(url, config)
    );

  },
};

