import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Pressable } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { CategoryProvider } from "../app/context/CategoryContext";
import { ExpenseProvider } from "../app/context/ExpenseContext";
import { ThemeProvider, useTheme } from "../app/context/ThemeContext";

SplashScreen.preventAutoHideAsync();

// Yeh component ThemeProvider ke ANDAR hai, isliye useTheme() chalega
const LayoutContent = () => {
  const { theme, isDark, setIsDark } = useTheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ExpenseProvider>
        <CategoryProvider>
          <Stack
            screenOptions={{
              headerShown: true,
              headerTitle: "Track your Expenses",
              headerStyle: {
                backgroundColor: theme.background,
                borderBottomWidth: 1,
                borderBottomColor: "red",
              } as any,
              headerTitleStyle: {
                color: theme.text,
                fontSize: 22,
                fontWeight: "bold",
              },
              headerShadowVisible: false,

              headerRight: () => (
                <Pressable onPress={() => setIsDark((prev: boolean) => !prev)}>
                  <Ionicons
                    name={isDark ? "moon-outline" : "sunny-outline"}
                    size={24}
                    color={theme.text}
                  />
                </Pressable>
              ),
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="screens" />
            <Stack.Screen
              name="Category"
              options={{
                title: "Select Category",
                presentation: "transparentModal",
                headerShown: false,
                animation: "fade",
                contentStyle: { backgroundColor: "white" },
              }}
            />
          </Stack>
        </CategoryProvider>
      </ExpenseProvider>
    </GestureHandlerRootView>
  );
};

const RootLayout = () => {
  return (
    <ThemeProvider>
      <LayoutContent />
    </ThemeProvider>
  );
};

export default RootLayout;
