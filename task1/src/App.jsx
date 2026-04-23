import React from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

import {
  ThemedButton,
  ThemedCard,
  ThemedText,
  ThemedInput,
  ThemeSwitcher
} from "./components/ThemedComponents";

function MainApp() {
  const { theme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: theme.colors.background
      }}
    >
      <ThemeSwitcher />

      <ThemedCard>
        <ThemedText size="28px">
          Lab 13.1 HOC Theme System
        </ThemedText>

        <ThemedText>
          Higher-Order Components inject theme props.
        </ThemedText>

        <ThemedInput placeholder="Enter your name..." />

        <div style={{ marginTop: "15px" }}>
          <ThemedButton>Primary</ThemedButton>
          <ThemedButton variant="secondary">
            Secondary
          </ThemedButton>
        </div>
      </ThemedCard>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}