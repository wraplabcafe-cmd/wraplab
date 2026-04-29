import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "@/components/ui/Card";

const OFFERS = [
  { id: "1", code: "FIRST20", title: "20% off first order", validUntil: "31 Dec 2025" },
  { id: "2", code: "COMBO50", title: "Wrap + Kombucha at ₹50 off", validUntil: "15 Apr 2025" },
];

export default function OffersScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-2 pb-4">
          <Text className="text-2xl font-bold text-gray-900">Offers</Text>
          <Text className="text-gray-500">Apply at checkout</Text>
        </View>

        {OFFERS.map((offer) => (
          <Card key={offer.id} className="mx-4 mb-4 p-4 border-primary-200 bg-primary-50">
            <Text className="font-mono font-semibold text-primary-700">{offer.code}</Text>
            <Text className="text-lg font-semibold text-gray-900 mt-1">{offer.title}</Text>
            <Text className="text-gray-500 text-sm mt-1">Valid till {offer.validUntil}</Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
