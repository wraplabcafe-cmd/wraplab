import { Stack } from "expo-router";

export default function OrdersLayout() {
  return (
    <Stack screenOptions={{ headerShown: true, title: "Order History" }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
