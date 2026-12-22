import { useLayoutEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

function getInitialTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem("visionx-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    const savedSettings = localStorage.getItem("visionx-settings");

    if (savedSettings) {
      const settings: unknown = JSON.parse(savedSettings);

      if (
        settings &&
        typeof settings === "object" &&
        "darkMode" in settings &&
        typeof settings.darkMode === "boolean"
      ) {
        return settings.darkMode ? "dark" : "light";
      }
    }
  } catch (error) {
    console.error("Unable to load theme preference:", error);
  }

  return "dark";
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("visionx-theme", theme);
    } catch (error) {
      console.error("Unable to save theme preference:", error);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
