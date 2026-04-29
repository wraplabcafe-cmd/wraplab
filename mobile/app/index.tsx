import { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";

export default function SplashScreen() {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (isAuthenticated) {
      router.replace("/(tabs)");
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, isLoading]);

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#0FA958", "#0b813b", "#075920"]}
        style={{ flex: 1 }}
        className="flex-1 items-center justify-center"
      >
        <View className="items-center justify-center">
          <View className="w-24 h-24 rounded-[28px] bg-white/20 items-center justify-center mb-6">
            <Ionicons name="leaf" size={52} color="#fff" />
          </View>
          <Text className="text-4xl font-bold text-white tracking-tight">The Wrap Lab</Text>
          <Text className="text-white/90 text-lg mt-2 font-medium">Healthy meals, delivered</Text>
          {isLoading && (
            <ActivityIndicator size="large" color="#fff" className="mt-8" />
          )}
        </View>
      </LinearGradient>
    </>
  );
}
