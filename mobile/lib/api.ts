import axios, { AxiosError } from "axios";
import { getStoredTokens, saveTokens, clearTokens } from "./auth-storage";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3001";
export const API_BASE = `${BASE_URL.replace(/\/$/, "")}/api/v1`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const { accessToken } = await getStoredTokens();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err: AxiosError) => {
    const original = err.config as typeof err.config & { _retry?: boolean };
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      const { refreshToken } = await getStoredTokens();
      if (refreshToken) {
        try {
          const { data } = await axios.post<{ accessToken: string; expiresIn: number }>(
            `${API_BASE}/auth/refresh`,
            { refreshToken }
          );
          await saveTokens({ accessToken: data.accessToken, refreshToken });
          if (original.headers) original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          await clearTokens();
        }
      }
    }
    return Promise.reject(err);
  }
);

// ─── Auth ───────────────────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  email: string | null;
  phone: string | null;
  fullName: string | null;
  avatarUrl: string | null;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: AuthUser;
}

export async function sendOtp(phone: string): Promise<{ success: boolean; message?: string }> {
  const { data } = await api.post<{ success: boolean; message?: string }>("auth/phone/send-otp", {
    phone,
  });
  return data;
}

export async function verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("auth/phone/verify", { phone, otp });
  return data;
}

/** Exchange a Firebase ID token (after client sign-in) for Wraplab JWTs. */
export async function authLoginFirebase(idToken: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("auth/firebase", { idToken });
  return data;
}

export async function logoutApi(refreshToken?: string): Promise<void> {
  await api.post("auth/logout", { refreshToken }).catch(() => {});
}

// ─── Users ───────────────────────────────────────────────────────────────────
export async function getMe(): Promise<AuthUser> {
  const { data } = await api.get<AuthUser>("users/me");
  return data;
}

// ─── Subscriptions ──────────────────────────────────────────────────────────
export interface SubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  type: string;
  durationDays: number;
  mealsPerWeek: number | null;
  price: string;
  isActive: boolean;
}

export interface DeliverySlot {
  id: string;
  zone: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: string;
  startedAt: string;
  endsAt: string;
  autoRenew: boolean;
  deliverySlotId: string | null;
  plan?: SubscriptionPlan;
  deliverySlot?: DeliverySlot;
  pauses?: { startDate: string; endDate: string }[];
  skips?: { skipDate: string }[];
}

export async function getMySubscription(): Promise<Subscription | null> {
  const { data } = await api.get<Subscription | null>("subscriptions/me");
  return data;
}

export async function getDeliveryDates(
  subscriptionId: string,
  from: string,
  to: string
): Promise<string[]> {
  const { data } = await api.get<string[]>(
    `subscriptions/${subscriptionId}/delivery-dates`,
    { params: { from, to } }
  );
  return data;
}

export async function pauseSubscription(
  subscriptionId: string,
  body: { startDate: string; endDate: string; reason?: string }
): Promise<unknown> {
  const { data } = await api.post(`subscriptions/${subscriptionId}/pause`, body);
  return data;
}

export async function removeSkip(
  subscriptionId: string,
  date: string
): Promise<{ success: boolean }> {
  const { data } = await api.delete<{ success: boolean }>(
    `subscriptions/${subscriptionId}/skip/${date}`
  );
  return data;
}

// ─── Orders ───────────────────────────────────────────────────────────────────
export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  total: string;
  scheduledDate: string | null;
  deliverySlotId: string | null;
  createdAt: string;
}

export async function getOrders(limit = 20, offset = 0): Promise<Order[]> {
  const { data } = await api.get<Order[]>("orders", { params: { limit, offset } });
  return data;
}
