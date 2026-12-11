import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import tw from "twrnc";
import { useCategory } from "../app/context/CategoryContext";
import { categories } from "./constant";
import { useTheme } from "./context/ThemeContext";

const Category = () => {
  const { setCategory } = useCategory();
  const { theme } = useTheme();

  const handleSelectedCategory = (item) => {
    setCategory(item);

    router.back();
  };

  const renderItem = ({ item }) => {
    return (
      <Pressable
        onPress={() => handleSelectedCategory(item)}
        style={tw`flex-1 p-4 rounded-xl items-center bg-white shadow-sm border border-gray-200 m-2`}
      >
        <Text style={tw`text-4xl`}>{item.icon}</Text>
        <Text style={tw`mt-2 text-center text-sm font-medium text-gray-700`}>
          {item.name}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
      <View style={tw`p-6`}>
        <Pressable onPress={() => router.back()}>
          <Text style={[tw`text-2xl font-bold`, { color: theme.text }]}>X</Text>
        </Pressable>

        <Text style={[tw`text-3xl font-bold mt-3`, { color: theme.text }]}>
          Select Category
        </Text>

        <Text
          style={[tw`text-base text-gray-500 mb-4 mt-2`, { color: theme.text }]}
        >
          Select a category that best describes what you spent money on
        </Text>
      </View>

      <FlatList
        style={tw`flex-1 mb-10`}
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={tw`p-4`}
      />
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({});
