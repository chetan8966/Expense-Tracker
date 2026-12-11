import { StyleSheet, Text, View } from "react-native";
import tw from "twrnc";
import { useTheme } from "../context/ThemeContext";

const ExpenseItemCard = ({
  icon,
  title,
  category,
  amount,
  date,
  color,
}: any) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        tw` rounded-2xl shadow-sm p-4 mb-3 mx-5 flex-row items-center justify-between`,
        { backgroundColor: theme.text },
      ]}
    >
      <View style={tw`flex-row items-center`}>
        <View
          style={tw`bg-gray-100 rounded-xl w-12 h-12 items-center justify-center mr-4`}
        >
          <Text style={tw`text-2xl`}>{icon}</Text>
        </View>
        <View>
          <Text style={[tw`text-base font-bold `, { color: theme.background }]}>
            {title}
          </Text>
          <View
            style={[
              tw`mt-1 px-2 py-1 rounded-lg self-start`,
              { backgroundColor: color },
            ]}
          >
            <Text style={tw`text-xs font-bold text-white`}>
              {""}
              {category}
            </Text>
          </View>
        </View>
      </View>

      <View style={tw`items-end`}>
        <Text style={[tw`text-base font-bold `, { color: theme.background }]}>
          ${amount}
        </Text>
        <Text style={[tw`text-xs mt-1`, { color: theme.secondaryText }]}>
          {date}
        </Text>
      </View>
    </View>
  );
};

export default ExpenseItemCard;

const styles = StyleSheet.create({});
