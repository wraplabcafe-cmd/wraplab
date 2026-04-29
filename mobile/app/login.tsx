import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/AuthContext";
import { sendOtp } from "@/lib/api";

export default function LoginScreen() {
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = async () => {
    const trimmed = phone.replace(/\D/g, "").slice(-10);
    if (trimmed.length < 10) {
      Alert.alert("Invalid phone", "Enter a valid 10-digit phone number.");
      return;
    }
    setLoading(true);
    try {
      const res = await sendOtp(trimmed);
      if (res.success) {
        setOtpSent(true);
        setStep("otp");
      } else {
        Alert.alert("Error", res.message ?? "Could not send OTP.");
      }
    } catch (e: unknown) {
      const msg = e && typeof e === "object" && "message" in e ? String((e as { message: string }).message) : "Network error. Is the API running?";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      Alert.alert("Enter OTP", "Please enter the code you received.");
      return;
    }
    const trimmedPhone = phone.replace(/\D/g, "").slice(-10);
    setLoading(true);
    try {
      await login(trimmedPhone, otp.trim());
      router.replace("/(tabs)");
    } catch (e: unknown) {
      const msg = e && typeof e === "object" && "message" in e ? String((e as { message: string }).message) : "Invalid or expired OTP.";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-6 justify-center"
      >
        <View className="mb-10">
          <Text className="text-3xl font-bold text-gray-900 mb-1">Welcome back</Text>
          <Text className="text-gray-500 text-base">Sign in to continue to The Wrap Lab</Text>
        </View>

        {step === "phone" ? (
          <>
            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">Phone number</Text>
              <View className="flex-row items-center bg-white rounded-[14px] border border-gray-200 px-4 py-3">
                <Ionicons name="call-outline" size={20} color="#64748b" />
                <TextInput
                  placeholder="10-digit mobile number"
                  placeholderTextColor="#94a3b8"
                  value={phone}
                  onChangeText={setPhone}
                  className="flex-1 ml-3 text-base text-gray-900"
                  keyboardType="phone-pad"
                  maxLength={14}
                />
              </View>
            </View>
            <Button
              onPress={handleSendOtp}
              disabled={loading}
              className="mb-6"
              size="lg"
              leftIcon={loading ? <ActivityIndicator size="small" color="#fff" /> : <Ionicons name="chatbubble-outline" size={20} color="#fff" />}
            >
              {loading ? "Sending…" : "Send OTP"}
            </Button>
          </>
        ) : (
          <>
            <View className="mb-2">
              <Text className="text-sm text-gray-500">Code sent to {phone || "your number"}</Text>
            </View>
            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">OTP</Text>
              <View className="flex-row items-center bg-white rounded-[14px] border border-gray-200 px-4 py-3">
                <Ionicons name="key-outline" size={20} color="#64748b" />
                <TextInput
                  placeholder="Enter 6-digit code"
                  placeholderTextColor="#94a3b8"
                  value={otp}
                  onChangeText={setOtp}
                  className="flex-1 ml-3 text-base text-gray-900"
                  keyboardType="number-pad"
                  maxLength={6}
                />
              </View>
            </View>
            <Button
              onPress={handleVerifyOtp}
              disabled={loading}
              className="mb-4"
              size="lg"
              leftIcon={loading ? <ActivityIndicator size="small" color="#fff" /> : <Ionicons name="log-in-outline" size={20} color="#fff" />}
            >
              {loading ? "Verifying…" : "Verify & sign in"}
            </Button>
            <Pressable onPress={() => setStep("phone")} disabled={loading} className="py-2">
              <Text className="text-primary-500 font-medium">Change number</Text>
            </Pressable>
          </>
        )}

        <Pressable
          onPress={() => router.push("/signup")}
          className="py-3 flex-row items-center justify-center mt-4"
        >
          <Text className="text-gray-600">Don&apos;t have an account? </Text>
          <Text className="text-primary-500 font-semibold">Sign up</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
