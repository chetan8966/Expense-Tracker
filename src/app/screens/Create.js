import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import tw from "twrnc";
import { useCategory } from "../context/CategoryContext";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

const Create = () => {
  const { theme } = useTheme();
  const [amount, setAmount] = useState(null);
  const [title, setTitle] = useState("");
  const { category, setCategory } = useCategory();
  const { addExpense } = useExpense();

  //   const { category: selectedCategory } = useLocalSearchParams();

  //   useEffect(() => {
  //   if (selectedCategory) {
  //     const parsedCategory = JSON.parse(selectedCategory);
  //     console.log("Received Category:", parsedCategory);
  //     setCategory(parsedCategory);
  //   }
  // }, [selectedCategory]);

  const handleAddExpense = () => {
    if (!amount || !title || !category) {
      console.log("Please fill in all fields");
      alert("Please fill in all fields");
      return;
    }
    console.log("amount: ", amount);
    console.log("title: ", title);
    console.log("category: ", category.name);

    addExpense({
      title,
      amount,
      category,
    });
    setAmount(null);
    setTitle("");
    setCategory("");
    router.back();
  };

  const handleCategoryInput = () => {
    router.push("/Category");
  };

  return (
    <View style={{ backgroundColor: theme.background, flex: 1 }}>
      <ScrollView contentContainerStyle={tw`p-6`}>
        <Text style={[tw`text-3xl font-bold `, { color: theme.text }]}>
          Add new Expense
        </Text>
        <Text style={[tw`text-base mt-2 mb-8`, { color: theme.secondaryText }]}>
          Enter the details of your Expense to help you track your spending.
        </Text>

        <View style={tw`mb-5`}>
          <Text
            style={[
              tw`text-lg font-semibold mb-2`,
              { color: theme.secondaryText },
            ]}
          >
            Enter Amount
          </Text>
          <TextInput
            placeholder="$0.00"
            placeholderTextColor={theme.secondaryText}
            style={[
              tw`border-2 border-gray-300 rounded-xl p-4 text-lg text-black`,
              { color: theme.secondaryText },
            ]}
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <View style={tw`mb-5`}>
          <Text
            style={[
              tw`text-lg font-semibold mb-2`,
              { color: theme.secondaryText },
            ]}
          >
            Title
          </Text>
          <TextInput
            placeholder="What was it for?"
            placeholderTextColor={theme.secondaryText}
            style={[
              tw`border-2 border-gray-300 rounded-xl p-4 text-lg text-black`,
              { color: theme.secondaryText },
            ]}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={tw`mb-5`}>
          <Text
            style={[
              tw`text-lg font-semibold mb-2`,
              { color: theme.secondaryText },
            ]}
          >
            Category
          </Text>

          <Pressable
            style={tw`flex-row justify-between items-center border-2 border-gray-300 rounded-xl p-4`}
            onPress={handleCategoryInput}
          >
            <View style={tw`flex-row items-center`}>
              <Text style={tw`text-2xl mr-3`}>{category?.icon || "🍔"}</Text>
              <Text style={[tw`text-lg`, { color: theme.secondaryText }]}>
                {category?.name || "Select Category"}
              </Text>
            </View>
            <Text style={[tw`text-2xl`, { color: theme.secondaryText }]}>
              &gt;
            </Text>
          </Pressable>
        </View>

        <Pressable
          style={[tw` p-4 rounded-xl mt-8`, { backgroundColor: theme.text }]}
          onPress={handleAddExpense}
        >
          <Text
            style={[
              tw`text-lg font-bold text-center`,
              { color: theme.background },
            ]}
          >
            Add Expense
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({});
