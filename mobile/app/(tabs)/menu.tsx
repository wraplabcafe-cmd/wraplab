import { View, Text, ScrollView, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { cardShadow } from "@/constants/theme";
import { IMAGES } from "@/constants/images";

const CATEGORIES = [
  { id: "all", name: "All" },
  { id: "salads", name: "Salads" },
  { id: "wraps", name: "Wraps" },
  { id: "kombucha", name: "Kombucha" },
];

const MENU_ITEMS = [
  {
    id: "1",
    name: "Kale Caesar",
    category: "Salads",
    calories: 320,
    price: "₹199",
    image: IMAGES.kaleCaesar,
  },
  {
    id: "2",
    name: "Greek Salad Bowl",
    category: "Salads",
    calories: 280,
    price: "₹179",
    image: IMAGES.greekSalad,
  },
  {
    id: "3",
    name: "Chicken Ranch Wrap",
    category: "Wraps",
    calories: 450,
    price: "₹249",
    image: IMAGES.chickenRanchWrap,
  },
  {
    id: "4",
    name: "Veggie Hummus Wrap",
    category: "Wraps",
    calories: 380,
    price: "₹219",
    image: IMAGES.veggieWrap,
  },
  {
    id: "5",
    name: "Ginger Lemon Kombucha",
    category: "Kombucha",
    calories: 45,
    price: "₹99",
    image: IMAGES.gingerKombucha,
  },
  {
    id: "6",
    name: "Berry Blast Kombucha",
    category: "Kombucha",
    calories: 50,
    price: "₹109",
    image: IMAGES.berryKombucha,
  },
];

export default function MenuScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 pt-2 pb-4">
          <Text className="text-gray-500 mb-3">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                className="bg-primary-500 rounded-full px-5 py-2.5 mr-2"
              >
                <Text className="text-white font-semibold">{cat.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View className="px-4 pb-6">
          <Text className="text-lg font-bold text-gray-900 mb-3">Popular</Text>
          <View className="gap-4">
            {MENU_ITEMS.map((item) => (
              <Pressable key={item.id} className="rounded-[18px] overflow-hidden bg-white" style={cardShadow}>
                <View className="flex-row">
                  <Image
                    source={{ uri: item.image }}
                    className="w-28 h-28"
                    resizeMode="cover"
                  />
                  <View className="flex-1 p-4 justify-between">
                    <View>
                      <Text className="font-bold text-gray-900 text-base">{item.name}</Text>
                      <Text className="text-sm text-gray-500 mt-0.5">
                        {item.calories} cal · {item.category}
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between mt-2">
                      <Text className="font-bold text-primary-500 text-lg">{item.price}</Text>
                      <Pressable className="bg-primary-500 rounded-xl px-4 py-2 flex-row items-center">
                        <Ionicons name="add" size={18} color="#fff" />
                        <Text className="text-white font-semibold text-sm ml-1">Add</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="px-4 pb-8">
          <Text className="text-lg font-bold text-gray-900 mb-3">More to try</Text>
          <View className="flex-row flex-wrap gap-3">
            {MENU_ITEMS.slice(0, 4).map((item) => (
              <Pressable
                key={`grid-${item.id}`}
                className="w-[47%] rounded-[18px] overflow-hidden bg-white"
                style={cardShadow}
              >
                <Image
                  source={{ uri: item.image }}
                  className="w-full h-32"
                  resizeMode="cover"
                />
                <View className="p-3">
                  <Text className="font-bold text-gray-900" numberOfLines={2}>{item.name}</Text>
                  <Text className="text-primary-500 font-semibold mt-1">{item.price}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
