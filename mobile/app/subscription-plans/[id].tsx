import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function PlanDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-4">
          <Text className="text-2xl font-bold text-gray-900">Plan details</Text>
          <Text className="text-gray-500">Plan ID: {id}</Text>
        </View>

        <Card className="mx-4 mt-4 p-4">
          <Text className="text-lg font-semibold text-gray-900">What's included</Text>
          <Text className="text-gray-600 mt-2">• 5 fresh meals per week</Text>
          <Text className="text-gray-600">• Free delivery on your chosen slot</Text>
          <Text className="text-gray-600">• Pause or skip anytime</Text>
          <Text className="text-gray-600">• Cancel anytime</Text>
        </Card>

        <View className="px-4 mt-6">
          <Button onPress={() => router.push({ pathname: "/checkout", params: { planId: id } })}>
            Continue to checkout
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
