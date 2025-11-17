// import axios, { type InternalAxiosRequestConfig } from "axios";

// const apiClient = axios.create({
//   baseURL: "https://api.freeapi.app/api/v1/",
//   timeout: 100000,
// });

// // Request interceptor
// apiClient.interceptors.request.use(
//   (config: InternalAxiosRequestConfig) => {
//     // Ensure headers exist
//     config.headers = config.headers || {};

//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers["Authorization"] = `Bearer ${token}`;
//     }

//     // Common headers
//     config.headers["Content-Type"] = "application/json; charset=utf-8";
//     config.headers["Accept"] = "application/json";
//     config.headers["Cache-Control"] = "no-store";

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.error("Unauthorized! Please log in again.");
//     }
//     return Promise.reject(error);
//   }
// );

// export default apiClient;

// ...existing code...
import axios, { type InternalAxiosRequestConfig, AxiosError } from "axios";
import axiosRetry from "axios-retry";
import AuthService from "../utilityServices/authServices/AuthService";
import ApiError from "./apiError";

axios.defaults.withCredentials = true;

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://api.freeapi.app/api/v1/",
  timeout: Number(import.meta.env.VITE_API_TIMEOUT ?? 100_000),
});

// configure retries (idempotent requests + common transient status codes)
axiosRetry(apiClient, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error: AxiosError | any) => {
    // network errors or idempotent methods (GET/HEAD/OPTIONS) are retried by default
    if (axiosRetry.isNetworkOrIdempotentRequestError(error)) return true;
    const status = error?.response?.status;
    return status === 429 || status === 502 || status === 503 || status === 504;
  },
  shouldResetTimeout: true,
});

// token refresh queue to avoid multiple parallel refresh calls
// let isRefreshing = false;
// type QueueItem = {
//   resolve: (value?: any) => void;
//   reject: (reason?: any) => void;
//   config: InternalAxiosRequestConfig;
// };
// const failedQueue: QueueItem[] = [];

// function processQueue(error: any, token: string | null = null) {
//   failedQueue.forEach((item) => {
//     if (error) {
//       item.reject(error);
//     } else {
//       if (token && item.config.headers) {
//         item.config.headers["Authorization"] = `Bearer ${token}`;
//       }
//       item.resolve(apiClient.request(item.config));
//     }
//   });
//   failedQueue.length = 0;
// }

// lightweight refresh client (no interceptors) to call refresh endpoint
// const refreshClient = axios.create({
//   baseURL: apiClient.defaults.baseURL,
//   timeout: 10_000,
// });

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    config.headers = config.headers || {};

  

    // Common headers (can be overridden per-request)
    config.headers["Content-Type"] = config.headers["Content-Type"] || "application/json; charset=utf-8";
    config.headers["Accept"] = config.headers["Accept"] || "application/json";
    config.headers["Cache-Control"] = config.headers["Cache-Control"] || "no-store";

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor with token refresh handling
// apiClient.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError & { config?: InternalAxiosRequestConfig }) => {
//     const originalConfig = error.config;

//     if (!originalConfig) {
//       return Promise.reject(error);
//     }

//     // If 401, attempt refresh (skip if this request already tried refresh)
//     if (error.response?.status === 401 && !(originalConfig as any)._retry && !error?.config?.url?.includes("login") && !isRefreshing) {
//       if (isRefreshing) {
//         // queue the request and return a promise that will resolve when refresh completes
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject, config: originalConfig });
//         });
//       }

//       (originalConfig as any)._retry = true;
//       const refreshToken = localStorage.getItem("refreshToken");
//       isRefreshing = true;

//       if (!refreshToken) {
//         isRefreshing = false;
//         return Promise.reject(error);
//       }

//       try {
//         // Adjust refresh endpoint as needed for your backend
//         const resp = await refreshClient.post("/auth/refresh", { refreshToken });
//         const newToken = resp.data?.accessToken ?? resp.data?.token;
//         if (!newToken) throw new Error("No token in refresh response");

//         localStorage.setItem("token", newToken);

//         processQueue(null, newToken);
//         isRefreshing = false;

//         // set new auth header and retry original request
//         originalConfig.headers = originalConfig.headers || {};
//         originalConfig.headers["Authorization"] = `Bearer ${newToken}`;
//         return apiClient.request(originalConfig);
//       } catch (refreshErr) {
//         processQueue(refreshErr, null);
//         isRefreshing = false;
//         // optionally clear tokens on failed refresh
//         localStorage.removeItem("token");
//         localStorage.removeItem("refreshToken");
//         return Promise.reject(refreshErr);
//       }
//     }

//     // For other errors, forward
//     return Promise.reject(error);
//   }
// );
let refreshingTokenInProgress = false;

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config;
    console.log("originalConfig", originalConfig);
    // skip refresh token call if already refreshing or it’s the refresh endpoint itself
    if (error?.config?.url?.includes("refresh") || !originalConfig) {
      return Promise.reject(error);
    }
    console.log("## refreshingTokenInProgress", refreshingTokenInProgress);
    // If 401, and not login endpoint
    if (error.response?.status === 401 && !error.config?.url?.includes("login") && !refreshingTokenInProgress) {
      try {
        refreshingTokenInProgress = true;

        // Call your backend refresh endpoint — cookie-based
        // Backend should send new cookies in the Set-Cookie header
        await apiClient.post("/auth/refresh", {}, { withCredentials: true });
        const response = await AuthService.refreshAccessToken();
        refreshingTokenInProgress = false;
        if (!(response instanceof ApiError)) {
        /* Replay the original request */
        return axios(originalConfig);
      }
       return Promise.reject(error);
        // console.log("inside errororororo")
        //     console.log("## refreshingTokenInProgress 1", refreshingTokenInProgress);

        // Retry the failed request (cookies are automatically included)
        // return apiClient(originalConfig);
      } catch (refreshErr) {
        refreshingTokenInProgress = false;

        // If refresh fails, redirect to login or handle logout
        console.warn("Refresh token failed, redirecting to login.");
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;


// ...existing code...
// import axios, { type InternalAxiosRequestConfig, AxiosError } from "axios";
// import axiosRetry from "axios-retry";

// /**
//  * Cookie-safe axios client:
//  * - withCredentials = true so httpOnly refresh cookies are sent by browser
//  * - XSRF handling via xsrfCookieName/xsrfHeaderName
//  * - in-memory access token (setAccessToken) used for Authorization header to avoid localStorage
//  *
//  * Also exports handle401Response for unit testing the refresh/rotation logic.
//  */

// const apiClient = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "https://api.freeapi.app/api/v1/",
//   timeout: Number(import.meta.env.VITE_API_TIMEOUT ?? 100_000),
//   withCredentials: true, // important for cookie-based refresh
//   xsrfCookieName: "XSRF-TOKEN", // server should set this cookie
//   xsrfHeaderName: "X-XSRF-TOKEN",
// });

// // sensible defaults
// apiClient.defaults.headers.common["Accept"] = "application/json";
// apiClient.defaults.headers.common["Cache-Control"] = "no-store";

// // configure retries (idempotent requests + common transient status codes)
// axiosRetry(apiClient, {
//   retries: Number(process.env.REACT_APP_AXIOS_RETRIES ?? 3),
//   retryDelay: axiosRetry.exponentialDelay,
//   retryCondition: (error: AxiosError | any) => {
//     if (axiosRetry.isNetworkOrIdempotentRequestError(error)) return true;
//     const status = error?.response?.status;
//     return status === 429 || status === 502 || status === 503 || status === 504;
//   },
//   shouldResetTimeout: true,
// });

// // -- auth state (in-memory) --
// let inMemoryAccessToken: string | null = null;
// export function setAccessToken(token: string | null) {
//   inMemoryAccessToken = token;
// }
// export function clearAuth() {
//   inMemoryAccessToken = null;
//   // instruct app to clear any non-httpOnly storage if used
// }

// // token refresh queue to avoid multiple parallel refresh calls
// let isRefreshing = false;
// type QueueItem = {
//   resolve: (value?: any) => void;
//   reject: (reason?: any) => void;
//   config: InternalAxiosRequestConfig;
// };
// const failedQueue: QueueItem[] = [];

// function processQueue(error: any, token: string | null = null) {
//   while (failedQueue.length) {
//     const item = failedQueue.shift()!;
//     if (error) {
//       item.reject(error);
//     } else {
//       if (token && item.config.headers) {
//         item.config.headers["Authorization"] = `Bearer ${token}`;
//       }
//       item.resolve(apiClient.request(item.config));
//     }
//   }
// }

// // lightweight refresh client (no interceptors) to call refresh endpoint
// // keep withCredentials=true so httpOnly refresh cookie is sent
// export const refreshClient = axios.create({
//   baseURL: apiClient.defaults.baseURL,
//   timeout: 10_000,
//   withCredentials: true,
//   xsrfCookieName: "XSRF-TOKEN",
//   xsrfHeaderName: "X-XSRF-TOKEN",
// });

// // Request interceptor: attach in-memory access token when available, otherwise rely on cookies
// apiClient.interceptors.request.use(
//   (config: InternalAxiosRequestConfig) => {
//     config.headers = config.headers || {};

//     // prefer in-memory token (safer than persistent storage)
//     if (inMemoryAccessToken) {
//       config.headers["Authorization"] = `Bearer ${inMemoryAccessToken}`;
//     }
//     // default content-type can be overridden per request
//     if (!config.headers["Content-Type"] && !(config.data instanceof FormData)) {
//       config.headers["Content-Type"] = "application/json; charset=utf-8";
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// /**
//  * handle401Response - extracted refresh logic so it can be unit tested.
//  * - originalConfig: request config that caused 401
//  * - refreshPath: endpoint to call to rotate refresh token (server should rotate refresh cookie + return new access token)
//  */
// export async function handle401Response(
//   error: AxiosError & { config?: InternalAxiosRequestConfig },
//   originalConfig: InternalAxiosRequestConfig,
//   refreshPath = "/auth/refresh"
// ): Promise<any> {
//   if (!originalConfig) {
//     return Promise.reject(error);
//   }

//   // If already retried, reject
//   if ((originalConfig as any)._retry) {
//     return Promise.reject(error);
//   }

//   // Queue logic
//   if (isRefreshing) {
//     return new Promise((resolve, reject) => {
//       failedQueue.push({ resolve, reject, config: originalConfig });
//     });
//   }

//   (originalConfig as any)._retry = true;
//   isRefreshing = true;

//   try {
//     // Call refresh endpoint. Server should rotate refresh token (httpOnly cookie) and may respond with new accessToken.
//     const resp = await refreshClient.post(refreshPath);
//     // prefer accessToken from response if server returns it; server should also set rotated refresh cookie
//     const newAccessToken = resp.data?.accessToken ?? resp.data?.token ?? null;
//     if (newAccessToken) {
//       setAccessToken(newAccessToken);
//     }

//     processQueue(null, newAccessToken);
//     isRefreshing = false;

//     // attach new token to original request if present
//     originalConfig.headers = originalConfig.headers || {};
//     if (newAccessToken) originalConfig.headers["Authorization"] = `Bearer ${newAccessToken}`;

//     // retry the original request
//     return apiClient.request(originalConfig);
//   } catch (refreshErr: any) {
//     processQueue(refreshErr, null);
//     isRefreshing = false;

//     // clear in-memory auth state and let app handle full logout if needed
//     clearAuth();

//     // If refresh fails with 401/400, propagate specific info
//     return Promise.reject(refreshErr);
//   }
// }

// // Response interceptor with token refresh handling - uses handle401Response
// apiClient.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError & { config?: InternalAxiosRequestConfig }) => {
//     const originalConfig = error.config;
//     if (error.response?.status === 401 && originalConfig) {
//       return handle401Response(error, originalConfig);
//     }
//     return Promise.reject(error);
//   }
// );

// export default apiClient;
