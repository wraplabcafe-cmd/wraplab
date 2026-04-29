import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const PLANS = [
  { id: "1", name: "5 Meals/Week", type: "weekly", price: "₹999", duration: "per week", meals: 5 },
  { id: "2", name: "7 Meals/Week", type: "weekly", price: "₹1,299", duration: "per week", meals: 7 },
  { id: "3", name: "Monthly Pro", type: "monthly", price: "₹4,499", duration: "per month", meals: 20 },
];

export default function SubscriptionPlansScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-2 pb-4">
          <Text className="text-2xl font-bold text-gray-900">Meal plans</Text>
          <Text className="text-gray-500">Subscribe and save. Pause or skip anytime.</Text>
        </View>

        {PLANS.map((plan) => (
          <Card key={plan.id} className="mx-4 mb-4 p-4">
            <Text className="text-lg font-semibold text-gray-900">{plan.name}</Text>
            <Text className="text-primary-600 font-bold text-xl mt-1">{plan.price}</Text>
            <Text className="text-gray-500 text-sm">{plan.duration} · {plan.meals} meals</Text>
            <View className="flex-row gap-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                onPress={() => router.push(`/subscription-plans/${plan.id}`)}
              >
                View details
              </Button>
              <Button
                size="sm"
                onPress={() => router.push({ pathname: "/checkout", params: { planId: plan.id } })}
              >
                Subscribe
              </Button>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
