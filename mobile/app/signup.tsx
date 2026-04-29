import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";

export default function SignupScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <View className="flex-1 px-6 justify-center">
        <View className="mb-10">
          <Text className="text-3xl font-bold text-gray-900 mb-1">Create account</Text>
          <Text className="text-gray-500 text-base">
            Join The Wrap Lab — sign up with your phone number (same as login).
          </Text>
        </View>
        <Button
          onPress={() => router.replace("/login")}
          size="lg"
          leftIcon={<Ionicons name="call-outline" size={20} color="#fff" />}
        >
          Continue with phone
        </Button>
        <Pressable
          onPress={() => router.back()}
          className="py-3 flex-row items-center justify-center mt-6"
        >
          <Text className="text-gray-600">Already have an account? </Text>
          <Text className="text-primary-500 font-semibold">Login</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
