import axios from "axios";

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function handleApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 500;
    const data = error.response?.data;

    if (status === 400 && data?.errors) {
      return new ApiError(400, "Doğrulama hatası", data.errors);
    }
    if (status === 401) {
      return new ApiError(401, "Oturum süresi doldu. Lütfen tekrar giriş yapın.");
    }
    if (status === 403) {
      return new ApiError(403, "Bu işlem için yetkiniz bulunmuyor.");
    }
    if (status === 404) {
      return new ApiError(404, "Kaynak bulunamadı.");
    }
    if (status === 429) {
      return new ApiError(429, "Çok fazla istek gönderildi. Lütfen bekleyin.");
    }
    return new ApiError(status, data?.detail ?? data?.title ?? "Bir hata oluştu.");
  }

  if (error instanceof Error) {
    return new ApiError(500, error.message);
  }

  return new ApiError(500, "Beklenmeyen bir hata oluştu.");
}

export function getValidationErrors(error: unknown): Record<string, string[]> | null {
  if (error instanceof ApiError && error.errors) {
    return error.errors;
  }
  return null;
}
