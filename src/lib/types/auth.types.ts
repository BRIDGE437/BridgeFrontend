export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role: 0 | 1 | 2; // 0=Founder, 1=Investor, 2=Talent
}

export interface TokenDto {
  accessToken: string;
  refreshToken: string;
  expiration: string;
}

export interface LoginResponse {
  id: string;
  username: string;
  email: string;
  token: TokenDto;
}

export interface RegisterResponse {
  id: string;
  username: string;
  email: string;
  role: number;
  token: TokenDto;
}

export interface GoogleLoginRequest {
  idToken: string;
  role: 0 | 1 | 2;
}

export interface RefreshTokenRequest {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: TokenDto;
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role?: number;
}
