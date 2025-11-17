import ApiError from "../../apis/apiError";
import { apiRequest } from "../../apis/apiRequest";
import ApiResponse from "../../apis/apiResponse";
import type { ChangePasswordFields, ForgotPasswordFields, ResetForgottenPasswordFields } from "../../constants";
import { RefreshTokenResp, User, type LoginResp } from "./AuthTypes";

class AuthService {
    USER_BASE_URL = "/api/v1/users";
    GOOGLE_LOGIN_REDIRECT_URL = "/api/v1/users/google";

    async loginService(
        email: string,
        password: string,
    ): Promise<LoginResp | ApiError> {
        const response = await apiRequest.post<LoginResp>(`${this.USER_BASE_URL}/login`, {
            email: email,
            password: password,
        });

        if (response instanceof ApiResponse && response.success) {
            return response.data;
        } else if (response instanceof ApiResponse) {
            /* 200 With error */
            return new ApiError(response.message);
        } else {
            /* ApiError Object */
            return response;
        }
    }

    async getCurrentUser(): Promise<User | ApiError> {
        const response = await apiRequest.get<User>(`${this.USER_BASE_URL}/current-user`);
        if (response instanceof ApiResponse && response.success) {
            return response.data;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async logoutService(): Promise<boolean | ApiError> {
        const response = await apiRequest.post<object>(`${this.USER_BASE_URL}/logout`, {})
        if (response instanceof ApiResponse && response.success) {
            return true;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async signUp(
        email: string,
        username: string,
        password: string,
        role: string,
    ): Promise<User | ApiError> {
        const response = await apiRequest.post<User>(`${this.USER_BASE_URL}/register`, {
            email: email,
            username,
            password,
            role,
        })
        if (response instanceof ApiResponse && response.success) {
            return response.data;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async changePassword(
        fields: ChangePasswordFields,
    ): Promise<boolean | ApiError> {
        const response = await apiRequest.post<object>(`${this.USER_BASE_URL}/change-password`, {
            newPassword: fields.newPassword,
            oldPassword: fields.currentPassword,
        })

        if (response instanceof ApiResponse && response.success) {
            return true;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }

    }

    async forgotPassword(
        fields: ForgotPasswordFields
    ): Promise<ApiResponse<null> | ApiError> {
        const response = await apiRequest.post<null>(`${this.USER_BASE_URL}/forgot-password`, {
            email: fields.email,
        })
        if (response instanceof ApiResponse && response.success) {
            return response;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async resetForgottenPassword(
        token: string,
        fields: ResetForgottenPasswordFields
    ): Promise<ApiResponse<object> | ApiError> {
        const response = await apiRequest.post<object>(`${this.USER_BASE_URL}/reset-password/${token}`, {
            newPassword: fields.newPassword,
        })

        if (response instanceof ApiResponse && response.success) {
            return response;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }

    }

    async refreshAccessToken(): Promise<ApiResponse<RefreshTokenResp> | ApiError> {
        const response = await apiRequest.post<RefreshTokenResp>(`${this.USER_BASE_URL}/refresh-token`, {})
        if (response instanceof ApiResponse && response.success) {
            return response;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        }
        return response;
    }

}

export default new AuthService();


