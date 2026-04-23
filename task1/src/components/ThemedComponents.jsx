import React from "react";
import withTheme from "../hocs/withTheme";

function Button({
  theme,
  children,
  variant = "primary",
  ...props
}) {
  const styles = {
    padding: "10px 18px",
    border: "none",
    borderRadius: theme.borderRadius.md,
    cursor: "pointer",
    margin: "5px",
    color: "white",
    background:
      variant === "secondary"
        ? theme.colors.secondary
        : theme.colors.primary
  };

  return (
    <button style={styles} {...props}>
      {children}
    </button>
  );
}

export const ThemedButton =
  withTheme(Button);

function Card({ theme, children }) {
  return (
    <div
      style={{
        background: theme.colors.surface,
        color: theme.colors.text,
        padding: "20px",
        borderRadius:
          theme.borderRadius.lg,
        border: `1px solid ${theme.colors.border}`,
        marginTop: "20px"
      }}
    >
      {children}
    </div>
  );
}

export const ThemedCard =
  withTheme(Card);

function Text({
  theme,
  children,
  size = "16px"
}) {
  return (
    <p
      style={{
        color: theme.colors.text,
        fontSize: size
      }}
    >
      {children}
    </p>
  );
}

export const ThemedText =
  withTheme(Text);

function Input({
  theme,
  ...props
}) {
  return (
    <input
      style={{
        padding: "10px",
        width: "100%",
        marginTop: "10px",
        borderRadius:
          theme.borderRadius.md,
        border: `1px solid ${theme.colors.border}`,
        background:
          theme.colors.background,
        color: theme.colors.text
      }}
      {...props}
    />
  );
}

export const ThemedInput =
  withTheme(Input);

function ThemeSwitcherBase({
  theme,
  isDark,
  toggleTheme
}) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 18px",
        borderRadius:
          theme.borderRadius.md,
        border: `1px solid ${theme.colors.border}`,
        background:
          theme.colors.surface,
        color: theme.colors.text,
        cursor: "pointer",
        marginBottom: "20px"
      }}
    >
      {isDark
        ? "Light Mode"
        : "Dark Mode"}
    </button>
  );
}

export const ThemeSwitcher =
  withTheme(ThemeSwitcherBase);