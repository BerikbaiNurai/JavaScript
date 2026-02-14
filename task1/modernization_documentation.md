Structural Changes
    Split code into ES6 modules:
        core.mjs - Core functionality
        utils.mjs - Utility functions
        config.mjs - Configuration constants
        main.mjs
    Remove global variables.
    Used import/export syntax.

Syntax Improvements:
    Replaced `var` with `const`/`let`.
    Converted constructor functions into ES6 classes.
    Added private fields using `#`.
    Replaced prototype methods with class methods.
    Used template literals instead of string concatenation.
    Replace forr-loop with `Array.reduce()`.
    Used arrow functions.

Benefits:
    Better encapsulation.
    Cleaner and more readable code.
    No global scope pollution.
    Improved scalability and maintainability.