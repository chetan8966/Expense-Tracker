import { createContext, useContext, useState } from "react";

const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: any) => {
  const [isDark, setIsDark] = useState(false);

  // const toggleTheme = () => {
  //   setIsDark((prev: boolean) => !prev);
  // };

  const theme = {
    isDark,
    background: isDark ? "#000000" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    secondaryText: isDark ? "#AAAAAA" : "#666666",
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
