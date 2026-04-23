import React from "react";
import ThemeContext from "../context/ThemeContext";

export function withTheme(WrappedComponent) {
  function EnhancedComponent(props) {
    return (
      <ThemeContext.Consumer>
        {(context) => {
          const { theme, isDark, toggleTheme } = context;

          return (
            <WrappedComponent
              {...props}
              theme={theme}
              isDark={isDark}
              toggleTheme={toggleTheme}
            />
          );
        }}
      </ThemeContext.Consumer>
    );
  }

  EnhancedComponent.displayName = `withTheme(${
    WrappedComponent.displayName ||
    WrappedComponent.name ||
    "Component"
  })`;

  return EnhancedComponent;
}

export default withTheme;