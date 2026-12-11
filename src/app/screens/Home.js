import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import tw from "twrnc";
import EmptyList from "../components/EmptyList";
import ExpenseItemCard from "../components/ExpenseItemCard";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

// const expensesData = [
//   {
//     id: "1",
//     icon: "🍔",
//     title: "Burger",
//     category: "Food",
//     amount: 250,
//     date: "2026-12-01",
//     color: "#FFE5D9",
//   },
//   {
//     id: "2",
//     icon: "🚕",
//     title: "Uber Ride",
//     category: "Transport",
//     amount: 180,
//     date: "2026-12-02",
//     color: "#E0F2FE",
//   },
//   {
//     id: "3",
//     icon: "🛍️",
//     title: "Shopping",
//     category: "Shopping",
//     amount: 1200,
//     date: "2026-12-02",
//     color: "#FCE7F3",
//   },
//   {
//     id: "4",
//     icon: "🎬",
//     title: "Movie Ticket",
//     category: "Entertainment",
//     amount: 350,
//     date: "2026-12-03",
//     color: "#EDE9FE",
//   },
//   {
//     id: "5",
//     icon: "☕",
//     title: "Coffee",
//     category: "Food",
//     amount: 120,
//     date: "2026-12-03",
//     color: "#FEF3C7",
//   },
//   {
//     id: "6",
//     icon: "💊",
//     title: "Medicines",
//     category: "Health",
//     amount: 450,
//     date: "2026-12-03",
//     color: "#DCFCE7",
//   },
//   {
//     id: "7",
//     icon: "💡",
//     title: "Electricity Bill",
//     category: "Bills",
//     amount: 1500,
//     date: "2026-12-04",
//     color: "#FEF9C3",
//   },
//   {
//     id: "8",
//     icon: "📚",
//     title: "Books",
//     category: "Education",
//     amount: 600,
//     date: "2026-12-04",
//     color: "#E0E7FF",
//   },
//   {
//     id: "9",
//     icon: "🎮",
//     title: "Game Purchase",
//     category: "Entertainment",
//     amount: 799,
//     date: "2026-12-04",
//     color: "#F3E8FF",
//   },
//   {
//     id: "10",
//     icon: "🍕",
//     title: "Pizza",
//     category: "Food",
//     amount: 499,
//     date: "2026-12-04",
//     color: "#FFE4E6",
//   },
// ];

const Home = () => {
  const { theme } = useTheme();
  console.log("bg:", theme.background);
  const { expenses, deleteExpense } = useExpense();
  const totalSum = expenses.reduce(
    (acc, expense) => acc + Number(expense.amount || 0),
    0,
  );

  // Delete Button
  const renderRightActions = (id) => {
    return (
      <Pressable
        onPress={() => deleteExpense(id)}
        style={tw`bg-red-500 justify-center items-center rounded-2xl mb-3 mr-5 px-6`}
      >
        <Text style={tw`text-white font-bold`}>Delete</Text>
      </Pressable>
    );
  };

  return (
    <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
      <View style={tw`px-5 pt-5 pb-3`}>
        <Text style={[tw`text-4xl font-bold`, { color: theme.text }]}>
          Hello👋
        </Text>
        <Text style={[tw`text-base mt-1`, { color: theme.secondaryText }]}>
          Welcome to the Expense Tracker App!
        </Text>
      </View>

      <View
        style={[
          tw` rounded-3xl p-6 my-5 mx-5 items-center shadow-lg`,
          { backgroundColor: theme.text },
        ]}
      >
        <Text style={[tw`text-base`, { color: theme.secondaryText }]}>
          Spent so far
        </Text>
        <Text
          style={[
            tw`text-base text-4xl mt-2 font-bold`,
            { color: theme.background },
          ]}
        >
          $ {totalSum.toFixed(2)}
        </Text>
      </View>

      <FlatList
        style={tw`flex-1`}
        data={expenses}
        renderItem={({ item }) => (
          <Swipeable
            renderRightActions={() => renderRightActions(item.id)}
            overshootRight={false}
          >
            <ExpenseItemCard
              icon={item.icon}
              title={item.title}
              category={item.category}
              amount={item.amount}
              date={item.date}
              color={item.color}
            />
          </Swipeable>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<EmptyList />}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
