import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { AuthUser } from "@/lib/api";
import {
  getStoredTokens,
  getStoredUser,
  saveTokens,
  saveUser,
  clearTokens,
} from "@/lib/auth-storage";
import { authLoginFirebase, verifyOtp, logoutApi } from "@/lib/api";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (phone: string, otp: string) => Promise<void>;
  /** After Firebase `signIn*` / `getIdToken()`, call this to get app JWTs from the API. */
  loginWithFirebaseIdToken: (idToken: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setUser = useCallback((u: AuthUser | null) => setUserState(u), []);

  const refreshUser = useCallback(async () => {
    const u = await getStoredUser();
    setUserState(u);
  }, []);

  const login = useCallback(async (phone: string, otp: string) => {
    const res = await verifyOtp(phone, otp);
    await saveTokens({
      accessToken: res.accessToken,
      refreshToken: res.refreshToken,
    });
    await saveUser(res.user);
    setUserState(res.user);
  }, []);

  const loginWithFirebaseIdToken = useCallback(async (idToken: string) => {
    const res = await authLoginFirebase(idToken);
    await saveTokens({
      accessToken: res.accessToken,
      refreshToken: res.refreshToken,
    });
    await saveUser(res.user);
    setUserState(res.user);
  }, []);

  const logout = useCallback(async () => {
    const { getStoredTokens } = await import("@/lib/auth-storage");
    const { refreshToken } = await getStoredTokens();
    await logoutApi(refreshToken ?? undefined);
    await clearTokens();
    setUserState(null);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { accessToken } = await getStoredTokens();
      const u = await getStoredUser();
      if (!cancelled) {
        setUserState(accessToken && u ? u : null);
      }
      if (!cancelled) setIsLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    loginWithFirebaseIdToken,
    logout,
    setUser,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
