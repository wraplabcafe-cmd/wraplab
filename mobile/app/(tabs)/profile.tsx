import { View, Text, ScrollView, Pressable, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { cardShadow } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import {
  useSubscription,
  useOrders,
  usePauseSubscription,
} from "@/hooks/useAccount";

function formatDate(d: string): string {
  const date = new Date(d);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatDayShort(d: string): string {
  const date = new Date(d + "T12:00:00");
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return `${days[date.getDay()]} ${date.getDate().toString().padStart(2, "0")}`;
}

function formatTimeRange(slot: { startTime?: string; endTime?: string } | null): string {
  if (!slot?.startTime || !slot?.endTime) return "—";
  const s = slot.startTime.slice(0, 5);
  const e = slot.endTime.slice(0, 5);
  return `${s} - ${e}`;
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { subscription, loading: subLoading, error: subError, refetch: refetchSub } = useSubscription();
  const { orders, loading: ordersLoading } = useOrders();
  const { pause, loading: pauseLoading } = usePauseSubscription(subscription?.id ?? null, refetchSub);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => logout().then(() => router.replace("/login")) },
    ]);
  };

  const handlePause = () => {
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + 7);
    const startStr = start.toISOString().slice(0, 10);
    const endStr = end.toISOString().slice(0, 10);
    pause(startStr, endStr).then(() => {
      Alert.alert("Paused", "Delivery paused for the selected period.");
    });
  };

  const scheduledOrders = orders
    .filter((o) => o.scheduledDate && new Date(o.scheduledDate) >= new Date())
    .sort((a, b) => (a.scheduledDate! > b.scheduledDate! ? 1 : -1))
    .slice(0, 8);

  const plan = subscription?.plan;
  const slot = subscription?.deliverySlot;
  const cycleStart = subscription?.startedAt ? new Date(subscription.startedAt) : null;
  const cycleEnd = subscription?.endsAt ? new Date(subscription.endsAt) : null;
  const totalDays = cycleStart && cycleEnd ? Math.ceil((cycleEnd.getTime() - cycleStart.getTime()) / (24 * 60 * 60 * 1000)) : 28;
  const elapsed = cycleStart ? Math.min(totalDays, Math.max(0, Math.ceil((Date.now() - cycleStart.getTime()) / (24 * 60 * 60 * 1000)))) : 0;
  const weekLabel = totalDays > 0 ? `Week ${Math.min(4, Math.ceil(elapsed / 7))} of ${Math.ceil(totalDays / 7)}` : "—";
  const progress = totalDays > 0 ? elapsed / totalDays : 0;

  const pausedRanges = subscription?.pauses ?? [];

  if (subLoading && !subscription) {
    return (
      <SafeAreaView className="flex-1 bg-surface items-center justify-center">
        <ActivityIndicator size="large" color="#0FA958" />
        <Text className="text-gray-500 mt-3">Loading account…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {subError ? (
          <View className="mx-4 mt-4 p-4 bg-red-50 rounded-xl border border-red-100">
            <Text className="text-red-700">{subError}</Text>
          </View>
        ) : null}

        {/* Active Plan Card */}
        {subscription && plan ? (
          <View className="mx-4 mt-4 rounded-2xl overflow-hidden" style={cardShadow}>
            <LinearGradient
              colors={["#e8f7ee", "#ffffff", "rgba(255,255,255,0.95)"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="p-4 pb-5"
            >
              <View className="bg-primary-100 self-start px-3 py-1 rounded-full">
                <Text className="text-xs font-bold text-primary-700 tracking-wide">
                  ACTIVE PLAN
                </Text>
              </View>
              <Text className="text-xl font-bold text-gray-900 mt-3 leading-tight">
                {plan.name}
              </Text>
              <Text className="text-gray-600 mt-2 text-sm leading-5">
                Next delivery window: {slot ? formatTimeRange(slot) : "—"} • {slot?.zone ?? "—"}
              </Text>
              <View className="flex-row gap-3 mt-4">
                <Pressable
                  onPress={() => router.push("/(tabs)/subscription-plans")}
                  className="flex-1 bg-primary-700 py-3 rounded-xl flex-row items-center justify-center gap-2"
                >
                  <Ionicons name="add" size={20} color="#fff" />
                  <Text className="text-white font-semibold">Extend Subscription</Text>
                </Pressable>
                <Pressable
                  onPress={handlePause}
                  disabled={pauseLoading}
                  className="flex-1 bg-peach-200 py-3 rounded-xl flex-row items-center justify-center gap-2"
                >
                  {pauseLoading ? (
                    <ActivityIndicator size="small" color="#0b813b" />
                  ) : (
                    <Ionicons name="pause" size={20} color="#0b813b" />
                  )}
                  <Text className="text-primary-800 font-semibold">Pause Delivery</Text>
                </Pressable>
              </View>
            </LinearGradient>
          </View>
        ) : (
          <View className="mx-4 mt-4 p-4 bg-white rounded-2xl border border-gray-100" style={cardShadow}>
            <Text className="text-gray-600">No active subscription</Text>
            <Pressable
              onPress={() => router.push("/(tabs)/subscription-plans")}
              className="mt-3 bg-primary-500 py-3 rounded-xl items-center"
            >
              <Text className="text-white font-semibold">View plans</Text>
            </Pressable>
          </View>
        )}

        {/* Current Cycle */}
        {subscription && cycleStart && cycleEnd && (
          <View className="mx-4 mt-5 bg-white rounded-[18px] p-4 border border-gray-100" style={cardShadow}>
            <Text className="text-base font-bold text-gray-900">Current Cycle</Text>
            <Text className="text-primary-600 font-semibold mt-1">{weekLabel}</Text>
            <View className="h-2 bg-gray-100 rounded-full mt-3 overflow-hidden">
              <View
                className="h-full bg-primary-600 rounded-full"
                style={{ width: `${Math.min(1, progress) * 100}%` }}
              />
            </View>
            <View className="flex-row mt-3 gap-6">
              <View>
                <Text className="text-xs text-gray-400 font-medium">STARTED</Text>
                <Text className="text-sm text-gray-800 font-medium">{formatDate(subscription.startedAt)}</Text>
              </View>
              <View>
                <Text className="text-xs text-gray-400 font-medium">RENEWS</Text>
                <Text className="text-sm text-gray-800 font-medium">{formatDate(subscription.endsAt)}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Payment */}
        <View className="mx-4 mt-5 bg-white rounded-[18px] p-4 border border-gray-100" style={cardShadow}>
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-bold text-gray-900">Payment</Text>
            <Pressable>
              <Text className="text-primary-600 font-semibold text-sm">Update Billing</Text>
            </Pressable>
          </View>
          <View className="mt-3 bg-gray-50 rounded-xl p-4 flex-row items-center gap-3">
            <Ionicons name="card-outline" size={24} color="#64748b" />
            <View className="flex-1">
              <Text className="font-semibold text-gray-800">VISA ending in 4242</Text>
              <Text className="text-sm text-gray-500">Expires 12/26</Text>
            </View>
          </View>
          <Text className="text-gray-500 text-sm mt-3">
            Need help with your billing or plan changes?
          </Text>
          <Pressable className="mt-2 flex-row items-center gap-2">
            <Ionicons name="chatbubble-outline" size={18} color="#0FA958" />
            <Text className="text-primary-500 font-semibold">Contact Support</Text>
          </Pressable>
        </View>

        {/* Delivery Schedule */}
        <View className="mx-4 mt-5 bg-white rounded-[18px] p-4 border border-gray-100" style={cardShadow}>
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-bold text-gray-900">Delivery Schedule</Text>
          </View>
          {ordersLoading ? (
            <ActivityIndicator size="small" color="#0FA958" className="my-4" />
          ) : (
            <View className="mt-3 gap-2">
              {scheduledOrders.map((o) => (
                <View key={o.id} className="rounded-xl p-3 flex-row items-center bg-primary-50">
                  <Ionicons name="checkmark-circle" size={22} color="#0FA958" />
                  <View className="flex-1 ml-3">
                    <Text className="font-semibold text-gray-800">
                      {o.scheduledDate ? formatDayShort(o.scheduledDate) : "—"}
                    </Text>
                    <Text className="text-gray-700">{plan?.name ?? "Subscription delivery"}</Text>
                    <Text className="text-xs text-gray-500 mt-0.5">
                      {slot ? formatTimeRange(slot) : "—"} • {slot?.zone ?? "—"}
                    </Text>
                  </View>
                </View>
              ))}
              {pausedRanges.map((p, i) => (
                <View key={`pause-${i}`} className="rounded-xl p-3 flex-row items-center bg-peach-100">
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-800">Paused</Text>
                    <Text className="text-gray-700">
                      {formatDate(p.startDate)} – {formatDate(p.endDate)}
                    </Text>
                  </View>
                </View>
              ))}
              {scheduledOrders.length === 0 && pausedRanges.length === 0 && (
                <Text className="text-gray-500 py-2">No upcoming deliveries</Text>
              )}
            </View>
          )}
        </View>

        {/* Promo Card */}
        <View className="mx-4 mt-5 rounded-2xl overflow-hidden" style={cardShadow}>
          <LinearGradient
            colors={["#d4f0e0", "#e8f7ee"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="p-4"
          >
            <Text className="text-base font-bold text-gray-900">Extend & Save ₹2,500.</Text>
            <Text className="text-gray-700 text-sm mt-1 leading-5">
              Add 4 more weeks and get two complimentary cold-pressed juices.
            </Text>
            <Pressable
              onPress={() => router.push("/(tabs)/subscription-plans")}
              className="mt-4 bg-primary-600 py-3 rounded-xl items-center"
            >
              <Text className="text-white font-semibold">Apply Offer</Text>
            </Pressable>
          </LinearGradient>
        </View>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          className="mx-4 mt-6 flex-row items-center justify-center py-4 rounded-[14px] bg-red-50 border border-red-100"
        >
          <Ionicons name="log-out-outline" size={22} color="#dc2626" />
          <Text className="text-red-600 font-semibold ml-2">Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
