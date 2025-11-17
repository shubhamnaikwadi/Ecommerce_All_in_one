// import { AxiosError,type AxiosResponse } from "axios";
// import ApiResponse from "./apiResponse";
// import ApiError,{ApiErrorResponse} from "./apiError";

// export const asyncHandler = async <T>(
//   func: () => Promise<AxiosResponse<ApiResponse<T>>>
// ): Promise<ApiResponse<T> | ApiError> => {
//   return Promise.resolve(func())
//     .then((data) => {
//       const res = data.data;
//       return new ApiResponse<T>(res.statusCode, res.data, res.message, res.success);
//     })
//     .catch((error: AxiosError<ApiErrorResponse>) => {
//       return new ApiError(error.message, error, error.response?.data);
//     });
// };

import { AxiosError,type AxiosResponse } from "axios";
import ApiResponse from "./apiResponse";
import ApiError,{ApiErrorResponse} from "./apiError";

export const asyncHandler = async <T>(
  func: () => Promise<AxiosResponse<ApiResponse<T>>>
): Promise<ApiResponse<T> | ApiError> => {
  try {
    const data = await func();             
    const res = data.data;
    return new ApiResponse<T>(res.statusCode, res.data, res.message, res.success);
  } catch (error) {
    const err = error as AxiosError<ApiErrorResponse>;
    return new ApiError(err.message, err, err.response?.data);
  }
};