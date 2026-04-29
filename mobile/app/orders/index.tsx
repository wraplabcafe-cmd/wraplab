import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "@/components/ui/Card";

const ORDERS = [
  { id: "WL-001", date: "12 Mar 2025", status: "Delivered", total: "₹999" },
  { id: "WL-002", date: "5 Mar 2025", status: "Delivered", total: "₹999" },
];

export default function OrderHistoryScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-2 pb-4">
          <Text className="text-2xl font-bold text-gray-900">Order history</Text>
          <Text className="text-gray-500">Your past orders</Text>
        </View>

        {ORDERS.map((order) => (
          <Card key={order.id} className="mx-4 mb-3 p-4">
            <View className="flex-row justify-between">
              <Text className="font-mono font-semibold text-gray-900">{order.id}</Text>
              <View className="bg-primary-100 px-2 py-0.5 rounded">
                <Text className="text-primary-700 text-sm font-medium">{order.status}</Text>
              </View>
            </View>
            <Text className="text-gray-500 text-sm mt-1">{order.date}</Text>
            <Text className="text-primary-600 font-semibold mt-2">{order.total}</Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
