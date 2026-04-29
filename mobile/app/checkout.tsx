import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function CheckoutScreen() {
  const { planId } = useLocalSearchParams<{ planId?: string }>();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-4">
          <Text className="text-2xl font-bold text-gray-900">Checkout</Text>
          <Text className="text-gray-500">Plan: {planId ?? "—"}</Text>
        </View>

        <Card className="mx-4 mt-4 p-4">
          <Text className="font-semibold text-gray-900">Delivery slot</Text>
          <Text className="text-gray-500 mt-1">Select your preferred slot (placeholder)</Text>
        </Card>

        <Card className="mx-4 mt-3 p-4">
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Subtotal</Text>
            <Text className="font-medium">₹999</Text>
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="text-gray-600">Tax</Text>
            <Text className="font-medium">₹0</Text>
          </View>
          <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-200">
            <Text className="font-semibold text-gray-900">Total</Text>
            <Text className="font-bold text-primary-600">₹999</Text>
          </View>
        </Card>

        <View className="px-4 mt-6">
          <Button onPress={() => router.back()}>Pay with Razorpay</Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
