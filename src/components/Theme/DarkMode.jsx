import "./darkmode.css";
import React, { createContext, useState, useContext } from "react";

const DarkModeContext = createContext();

export function DarkModeProvider({ children }) {
  // CHANGED: darkMode → isDark (clearer meaning)
  const [isDark, setIsDark] = useState(false);

  // CHANGED: ToggleMode → switchTheme (better name for action)
  const switchTheme = () => setIsDark((prev) => !prev);

  return (
    <DarkModeContext.Provider value={{ isDark, switchTheme }}>
      {/* CHANGED: darkMode → isDark */}
      <div className={`app ${isDark ? "dark-mode" : ""}`}>
        {children}
      </div>
    </DarkModeContext.Provider>
  );
}

// Hook for easy usage
export function useDarkMode() {
  return useContext(DarkModeContext);
}
