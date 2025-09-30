import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import "./index.css";
import App from "./App.jsx";

// Define available themes
export const themes = {
  oceanTeal: {
    name: "Ocean Teal",
    palette: {
      mode: "light",
      primary: { main: "#006A67", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
  royalPurple: {
    name: "Royal Purple",
    palette: {
      mode: "light",
      primary: { main: "#6B46C1", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
  sunsetOrange: {
    name: "Sunset Orange",
    palette: {
      mode: "light",
      primary: { main: "#EA580C", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
  forestGreen: {
    name: "Forest Green",
    palette: {
      mode: "light",
      primary: { main: "#047857", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
  midnightBlue: {
    name: "Midnight Blue",
    palette: {
      mode: "light",
      primary: { main: "#1E3A8A", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
  rosePink: {
    name: "Rose Pink",
    palette: {
      mode: "light",
      primary: { main: "#BE185D", contrastText: "#ffffff" },
      secondary: { main: "#ffffff" },
    },
  },
};

function AppWrapper() {
  const [currentThemeKey, setCurrentThemeKey] = useState(() => {
    return localStorage.getItem("selectedTheme") || "oceanTeal";
  });

  useEffect(() => {
    localStorage.setItem("selectedTheme", currentThemeKey);
  }, [currentThemeKey]);

  const theme = createTheme({ palette: themes[currentThemeKey].palette });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App
        currentThemeKey={currentThemeKey}
        onThemeChange={setCurrentThemeKey}
      />
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>
);
