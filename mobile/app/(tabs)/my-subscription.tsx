import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function MySubscriptionScreen() {
  const hasActive = true; // TODO: from auth/API

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-2 pb-4">
          <Text className="text-2xl font-bold text-gray-900">My subscription</Text>
          <Text className="text-gray-500">Manage your meal plan</Text>
        </View>

        {hasActive ? (
          <>
            <Card className="mx-4 p-4 bg-primary-50 border-primary-200">
              <Text className="text-primary-700 font-medium">Active</Text>
              <Text className="text-lg font-semibold text-gray-900 mt-1">5 Meals/Week</Text>
              <Text className="text-gray-600 mt-1">Next delivery: Tue, 10:00–12:00</Text>
              <Text className="text-gray-500 text-sm mt-1">Renews on 15 Apr 2025</Text>
              <Button variant="outline" size="sm" className="mt-4">
                Change slot
              </Button>
            </Card>

            <View className="px-4 mt-4">
              <Text className="font-semibold text-gray-900 mb-2">Quick actions</Text>
              <Button variant="outline" className="mb-2">Pause subscription</Button>
              <Button variant="outline" className="mb-2">Skip next delivery</Button>
              <Button variant="outline" className="border-red-200 text-red-600">Cancel subscription</Button>
            </View>
          </>
        ) : (
          <Card className="mx-4 p-6 items-center">
            <Text className="text-gray-500 text-center">You don't have an active subscription.</Text>
            <Button className="mt-4" onPress={() => {}}>
              Browse plans
            </Button>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
