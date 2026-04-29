import { View, Text, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function DietTrackerScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-2 pb-4">
          <Text className="text-2xl font-bold text-gray-900">Diet tracker</Text>
          <Text className="text-gray-500">Log calories, protein & weight</Text>
        </View>

        <Card className="mx-4 p-4">
          <Text className="font-semibold text-gray-900 mb-3">Today's log</Text>
          <TextInput
            placeholder="Calories"
            placeholderTextColor="#94a3b8"
            className="bg-gray-100 rounded-lg px-3 py-2 mb-2"
            keyboardType="numeric"
          />
          <TextInput
            placeholder="Protein (g)"
            placeholderTextColor="#94a3b8"
            className="bg-gray-100 rounded-lg px-3 py-2 mb-2"
            keyboardType="numeric"
          />
          <TextInput
            placeholder="Weight (kg)"
            placeholderTextColor="#94a3b8"
            className="bg-gray-100 rounded-lg px-3 py-2 mb-3"
            keyboardType="numeric"
          />
          <Button size="sm">Save log</Button>
        </Card>

        <View className="px-4 mt-4">
          <Text className="font-semibold text-gray-900 mb-2">This week</Text>
          <Card className="p-4">
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Mon</Text>
              <Text className="font-medium">1,200 cal</Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-gray-600">Tue</Text>
              <Text className="font-medium">1,450 cal</Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-gray-600">Wed</Text>
              <Text className="font-medium">—</Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
