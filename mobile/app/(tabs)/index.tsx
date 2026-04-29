import { View, Text, Pressable, FlatList, Image, ScrollView, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { cardShadow } from "@/constants/theme";
import { IMAGES } from "@/constants/images";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BANNER_WIDTH = SCREEN_WIDTH - 40;
const BANNER_HEIGHT = 160;

const QUICK_ACTIONS = [
  { id: "menu", label: "Browse Menu", icon: "restaurant-outline" as const, route: "/(tabs)/menu" },
  { id: "orders", label: "Orders", icon: "receipt-outline" as const, route: "/(tabs)/orders" },
  { id: "diet", label: "Diet Tracker", icon: "fitness-outline" as const, route: "/(tabs)/diet" },
  { id: "offers", label: "Offers", icon: "pricetag-outline" as const, route: "/(tabs)/offers" },
];

const BANNERS = [
  { id: "1", image: IMAGES.banner1, title: "Fresh Wraps & Bowls" },
  { id: "2", image: IMAGES.banner2, title: "Healthy Salads" },
  { id: "3", image: IMAGES.banner3, title: "Start Your Day Right" },
];

const MENU_ITEMS = [
  { id: "1", name: "Salads", image: IMAGES.salad, route: "/(tabs)/menu" },
  { id: "2", name: "Wraps", image: IMAGES.wrap, route: "/(tabs)/menu" },
  { id: "3", name: "Kombucha", image: IMAGES.kombucha, route: "/(tabs)/menu" },
  { id: "4", name: "Combos", image: IMAGES.combo, route: "/(tabs)/menu" },
];

const FEATURED_ITEMS = [
  { id: "1", name: "Kale Caesar", price: "₹199", image: IMAGES.kaleCaesar },
  { id: "2", name: "Chicken Ranch Wrap", price: "₹249", image: IMAGES.chickenRanchWrap },
  { id: "3", name: "Ginger Kombucha", price: "₹99", image: IMAGES.gingerKombucha },
];

const userName = "Yoharaj";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pt-5 pb-2">
          <Text className="text-2xl font-bold text-gray-900">Hi {userName} 👋</Text>
          <Text className="text-gray-500 mt-1">Your next delivery is just a tap away.</Text>
        </View>

        <View className="mt-5 px-5">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 20 }}
            snapToInterval={BANNER_WIDTH + 12}
            snapToAlignment="start"
            decelerationRate="fast"
          >
            {BANNERS.map((banner) => (
              <Pressable
                key={banner.id}
                onPress={() => router.push("/(tabs)/menu")}
                className="rounded-[18px] overflow-hidden"
                style={[{ width: BANNER_WIDTH, height: BANNER_HEIGHT }, cardShadow]}
              >
                <Image
                  source={{ uri: banner.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/30" />
                <View className="absolute bottom-0 left-0 right-0 p-4">
                  <Text className="text-white font-bold text-lg">{banner.title}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View className="px-5 mt-5">
          <View
            className="rounded-[18px] overflow-hidden p-5 bg-white"
            style={cardShadow}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <View className="flex-row items-center">
                  <View className="w-2 h-8 rounded-full bg-primary-500 mr-3" />
                  <Text className="text-lg font-bold text-gray-900">Active subscription</Text>
                </View>
                <Text className="text-primary-600 font-medium mt-2">5 meals/week</Text>
                <Text className="text-gray-500 text-sm mt-1">Next delivery: Tue 10–12</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#0FA958" />
            </View>
            <Pressable
              onPress={() => router.push("/(tabs)/my-subscription")}
              className="mt-4 flex-row items-center justify-center py-3 rounded-xl bg-primary-50 border border-primary-200"
            >
              <Ionicons name="repeat-outline" size={18} color="#0FA958" />
              <Text className="text-primary-600 font-semibold ml-2">Manage subscription</Text>
            </Pressable>
          </View>
        </View>

        <View className="mt-8 px-5">
          <Text className="text-lg font-bold text-gray-900 mb-3">Featured this week</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 20 }}
          >
            {FEATURED_ITEMS.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => router.push("/(tabs)/menu")}
                className="rounded-[18px] overflow-hidden bg-white w-40"
                style={cardShadow}
              >
                <Image
                  source={{ uri: item.image }}
                  className="w-full h-28"
                  resizeMode="cover"
                />
                <View className="p-3">
                  <Text className="font-bold text-gray-900" numberOfLines={2}>{item.name}</Text>
                  <Text className="text-primary-500 font-semibold mt-1">{item.price}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View className="mt-8 px-5">
          <Text className="text-lg font-bold text-gray-900 mb-3">Browse by category</Text>
          <FlatList
            horizontal
            data={MENU_ITEMS}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 20 }}
            scrollEnabled
            renderItem={({ item }) => (
              <Pressable
                onPress={() => router.push(item.route as any)}
                className="mr-4 w-36"
              >
                <View
                  className="rounded-[18px] overflow-hidden h-36 bg-white"
                  style={cardShadow}
                >
                  <Image
                    source={{ uri: item.image }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                  <View className="absolute inset-0 bg-black/20" />
                  <View className="absolute bottom-0 left-0 right-0 p-3 bg-black/40">
                    <Text className="text-white font-bold text-sm">{item.name}</Text>
                  </View>
                </View>
              </Pressable>
            )}
          />
        </View>

        <View className="mt-8 px-5 pb-8">
          <Text className="text-lg font-bold text-gray-900 mb-3">Quick actions</Text>
          <View className="flex-row flex-wrap gap-3">
            {QUICK_ACTIONS.map((action) => (
              <Pressable
                key={action.id}
                onPress={() => router.push(action.route as any)}
                className="w-[47%] rounded-[18px] overflow-hidden bg-white p-4"
                style={cardShadow}
              >
                <View className="w-12 h-12 rounded-xl bg-primary-50 items-center justify-center mb-3">
                  <Ionicons name={action.icon} size={26} color="#0FA958" />
                </View>
                <Text className="font-bold text-gray-900">{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
