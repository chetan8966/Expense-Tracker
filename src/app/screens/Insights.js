import { StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import tw from "twrnc";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

const Insights = () => {
  const { expenses } = useExpense();
  const { theme } = useTheme();

  // Category-wise amount and color
  const categoryTotals = expenses.reduce((acc, expense) => {
    const category = expense.category;

    if (!acc[category]) {
      acc[category] = {
        value: 0,
        color: expense.color,
      };
    }

    acc[category].value += Number(expense.amount);

    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([category, details]) => ({
    value: details.value,
    color: details.color,
    text: category,
  }));

  const totalAmount = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0,
  );

  return (
    <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
      <Text
        style={[
          tw`text-3xl font-bold text-center my-10`,
          { color: theme.text },
        ]}
      >
        Spending Summary
      </Text>

      <View style={tw`items-center`}>
        {data.length > 0 ? (
          <PieChart
            donut
            data={data}
            radius={140}
            innerRadius={55}
            showText
            textColor="white"
            textSize={12}
            centerLabelComponent={() => (
              <View style={tw`items-center`}>
                <Text style={tw`text-gray-500`}>Total Spent</Text>
                <Text style={tw`text-xl font-bold`}>${totalAmount}</Text>
              </View>
            )}
          />
        ) : (
          <Text style={tw`text-gray-500`}>No expenses available</Text>
        )}
      </View>

      {/* Category Legend */}
      <View style={tw`px-5 mt-8`}>
        {data.map((item, index) => (
          <View
            key={index}
            style={tw`flex-row items-center justify-between mb-4`}
          >
            <View style={tw`flex-row items-center gap-3`}>
              <View
                style={[styles.colorBox, { backgroundColor: item.color }]}
              />
              <Text style={[tw`text-base font-medium`, { color: theme.text }]}>
                {item.text}
              </Text>
            </View>

            <Text style={[tw`font-bold`, { color: theme.text }]}>
              ${item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Insights;

const styles = StyleSheet.create({
  colorBox: {
    width: 16,
    height: 16,
    borderRadius: 5,
  },
});
