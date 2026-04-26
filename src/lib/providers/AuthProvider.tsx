"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { GoogleOAuthProvider } from "@react-oauth/google";
import * as authApi from "@/lib/api/auth.api";
import { handleApiError } from "@/lib/api/errors";
import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  GoogleLoginRequest,
} from "@/lib/types/auth.types";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  register: (request: RegisterRequest) => Promise<void>;
  googleLogin: (idToken: string, role: 0 | 1 | 2) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function parseJwt(token: string): Record<string, string> | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function getUserFromStorage(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem("bridge_user");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize auth state from localStorage
  useEffect(() => {
    const token = localStorage.getItem("bridge_access_token");
    if (token) {
      const storedUser = getUserFromStorage();
      if (storedUser) {
        setUser(storedUser);
      } else {
        // Try to decode from JWT
        const payload = parseJwt(token);
        if (payload) {
          const decoded: AuthUser = {
            id:
              payload[
                "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
              ] ?? "",
            username:
              payload[
                "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"
              ] ?? "",
            email:
              payload[
                "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
              ] ?? "",
          };
          setUser(decoded);
          localStorage.setItem("bridge_user", JSON.stringify(decoded));
        } else {
          // Invalid token
          localStorage.removeItem("bridge_access_token");
          localStorage.removeItem("bridge_refresh_token");
        }
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (request: LoginRequest) => {
      try {
        const response = await authApi.login(request);
        const authUser: AuthUser = {
          id: response.id,
          username: response.username,
          email: response.email,
        };

        localStorage.setItem(
          "bridge_access_token",
          response.token.accessToken
        );
        localStorage.setItem(
          "bridge_refresh_token",
          response.token.refreshToken
        );
        localStorage.setItem("bridge_user", JSON.stringify(authUser));

        setUser(authUser);
        router.push("/akis");
      } catch (error) {
        throw handleApiError(error);
      }
    },
    [router]
  );

  const register = useCallback(
    async (request: RegisterRequest) => {
      try {
        const response = await authApi.register(request);
        const authUser: AuthUser = {
          id: response.id,
          username: response.username,
          email: response.email,
          role: response.role,
        };

        localStorage.setItem(
          "bridge_access_token",
          response.token.accessToken
        );
        localStorage.setItem(
          "bridge_refresh_token",
          response.token.refreshToken
        );
        localStorage.setItem("bridge_user", JSON.stringify(authUser));

        setUser(authUser);
        router.push("/akis");
      } catch (error) {
        throw handleApiError(error);
      }
    },
    [router]
  );

  const googleLogin = useCallback(
    async (idToken: string, role: 0 | 1 | 2) => {
      try {
        const response = await authApi.googleLogin({ idToken, role });
        const authUser: AuthUser = {
          id: response.id,
          username: response.username,
          email: response.email,
        };

        localStorage.setItem(
          "bridge_access_token",
          response.token.accessToken
        );
        localStorage.setItem(
          "bridge_refresh_token",
          response.token.refreshToken
        );
        localStorage.setItem("bridge_user", JSON.stringify(authUser));

        setUser(authUser);
        router.push("/akis");
      } catch (error) {
        throw handleApiError(error);
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("bridge_access_token");
    localStorage.removeItem("bridge_refresh_token");
    localStorage.removeItem("bridge_user");
    setUser(null);
    router.push("/login");
  }, [router]);

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthContext.Provider
        value={{
          user,
          isAuthenticated: !!user,
          isLoading,
          login,
          register,
          googleLogin,
          logout,
        }}
      >
        {children}
      </AuthContext.Provider>
    </GoogleOAuthProvider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
