import { useState } from "react";
import { createContext } from "react";

const ThemeContext = createContext("light");
export default ThemeContext;

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
