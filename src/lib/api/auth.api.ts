import apiClient from "./client";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  GoogleLoginRequest,
  RefreshTokenResponse,
} from "@/lib/types/auth.types";

export async function login(request: LoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/Auth/login", request);
  return data;
}

export async function register(request: RegisterRequest): Promise<RegisterResponse> {
  const { data } = await apiClient.post<RegisterResponse>("/Auth/register", request);
  return data;
}

export async function googleLogin(request: GoogleLoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/Auth/google-login", request);
  return data;
}

export interface ForgotPasswordResponse {
  accepted: boolean;
  message: string;
}

export async function forgotPassword(email: string): Promise<ForgotPasswordResponse> {
  const { data } = await apiClient.post<ForgotPasswordResponse>(
    "/Auth/forgot-password",
    { email }
  );
  return data;
}

export interface ResetPasswordResponse {
  success: boolean;
  errors: string[] | null;
}

export async function resetPassword(
  email: string,
  token: string,
  newPassword: string
): Promise<ResetPasswordResponse> {
  const { data } = await apiClient.post<ResetPasswordResponse>(
    "/Auth/reset-password",
    { email, token, newPassword }
  );
  return data;
}

export async function refreshToken(
  accessToken: string,
  refreshTokenValue: string
): Promise<RefreshTokenResponse> {
  const { data } = await apiClient.post<RefreshTokenResponse>(
    "/Auth/refresh-token",
    { accessToken, refreshToken: refreshTokenValue }
  );
  return data;
}
