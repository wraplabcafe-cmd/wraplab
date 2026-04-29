import { useState, useCallback, useEffect } from "react";
import {
  getMySubscription,
  getDeliveryDates,
  getOrders,
  pauseSubscription,
  removeSkip,
  type Subscription,
  type Order,
} from "@/lib/api";

export function useSubscription() {
  const [data, setData] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const sub = await getMySubscription();
      setData(sub ?? null);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load subscription");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { subscription: data, loading, error, refetch };
}

export function useDeliverySchedule(subscriptionId: string | null) {
  const [dates, setDates] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!subscriptionId) {
      setDates([]);
      return;
    }
    const from = new Date();
    const to = new Date();
    to.setMonth(to.getMonth() + 1);
    const fromStr = from.toISOString().slice(0, 10);
    const toStr = to.toISOString().slice(0, 10);

    setLoading(true);
    getDeliveryDates(subscriptionId, fromStr, toStr)
      .then(setDates)
      .catch(() => setDates([]))
      .finally(() => setLoading(false));
  }, [subscriptionId]);

  return { dates, loading };
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getOrders(30, 0);
      setOrders(list);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { orders, loading, refetch };
}

export function usePauseSubscription(subscriptionId: string | null, onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);

  const pause = useCallback(
    async (startDate: string, endDate: string, reason?: string) => {
      if (!subscriptionId) return;
      setLoading(true);
      try {
        await pauseSubscription(subscriptionId, { startDate, endDate, reason });
        onSuccess?.();
      } finally {
        setLoading(false);
      }
    },
    [subscriptionId, onSuccess]
  );

  return { pause, loading };
}

export function useResumeDelivery(subscriptionId: string | null, onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);

  const resume = useCallback(
    async (date: string) => {
      if (!subscriptionId) return;
      setLoading(true);
      try {
        await removeSkip(subscriptionId, date);
        onSuccess?.();
      } finally {
        setLoading(false);
      }
    },
    [subscriptionId, onSuccess]
  );

  return { resume, loading };
}
