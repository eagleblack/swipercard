// src/context/ThemeContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { themes, themesOrder } from "../constants/themes";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => themesOrder[0] || "ocean");
  const theme = useMemo(() => themes[themeId] || themes["dark"], [themeId]);

  useEffect(() => {
    if (!themes[themeId]) {
      setThemeId(themesOrder[0] || "ocean");
      return;
    }
    localStorage.setItem("themeId", themeId);
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
export default ThemeContext;
