import { Platform, Pressable } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const TAB_BAR_HEIGHT = 64;
const TAB_BAR_MARGIN = 20;
const TAB_BAR_RADIUS = 28;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#F4F6F8" },
        headerShadowVisible: false,
        headerTintColor: "#1a1a1a",
        headerTitleStyle: { fontWeight: "700", fontSize: 18 },
        tabBarActiveTintColor: "#0FA958",
        tabBarInactiveTintColor: "#64748b",
        tabBarLabelStyle: { fontWeight: "600", fontSize: 11 },
        tabBarStyle: {
          position: "absolute",
          bottom: TAB_BAR_MARGIN,
          left: TAB_BAR_MARGIN,
          right: TAB_BAR_MARGIN,
          height: TAB_BAR_HEIGHT,
          borderRadius: TAB_BAR_RADIUS,
          backgroundColor: "#ffffff",
          borderTopWidth: 0,
          paddingTop: 8,
          ...Platform.select({
            ios: {
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
            },
            android: {
              elevation: 8,
            },
          }),
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        sceneStyle: {
          paddingBottom: TAB_BAR_HEIGHT + TAB_BAR_MARGIN + 16,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => <Ionicons name="restaurant" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, size }) => <Ionicons name="receipt" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="diet"
        options={{
          title: "Diet",
          tabBarIcon: ({ color, size }) => <Ionicons name="fitness" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Account",
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
          headerRight: () => (
            <Pressable className="mr-4 p-1" onPress={() => {}}>
              <Ionicons name="settings-outline" size={22} color="#1a1a1a" />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="subscription-plans"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="my-subscription"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="offers"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
