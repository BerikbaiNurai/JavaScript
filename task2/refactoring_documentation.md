<!-- Module Pattern Refactoring -->
I refactoring the legacy code using Module Pattern. The main changes:

1.Core Module (`module1.js`)
    handles product and cart management, user management, and order processing.
    Private variables: `products`, `cart`, `user`.
    Public functions: `addProfuct`, `removeProduct`, `addToCart`, `removeFromCart`, `setUser`, `updateUser`, `processOrder`.

2.Utility Module (`module2.js`)
    Functios for validation, formatting, date and timestamp.
    Exposed only functions needed in Core module.

3.Configuration Module (`,odule3.js`)
    Handles currency, language, theme, discount, shipping cost, tax rate.
    Public setters and getters.
    Update totals and displays whn configuration chages.

Benefits of Module Pattern:
    Encapsulation of data (variables are private).
    Reduces global namespace pollution.
    Easier to maintain and test each module seperately.

<!-- Namespace Pattern Application -->
1. Created the namespace:
    const MyApp = MyApp || {};
    MyApp . Modules = MyApp . Modules || {};
    MyApp . Utils = MyApp . Utils || {};
    MyApp.Config = MyApp.Config || {};

2.Organized modules under namespace:
    MyApp.Modules.Core - Core functionality module.
    MyApp.Utils - Utility functions module.
    MyApp.Config - Configuration module.

How it helps: All modules are under MyApp - no pollution of global scope. Nested namespaces create a logical hierarchy. Modules can be extebnded without conflicts. IIFE ensures private scope inside modules.

3.Changes Made: Global variables, Tightly coupled functions, Code duplication, LAck of organization and Excapsulation.

4.Conclusion:
Refactoring improved the legacy code by:
    Excapsulation variables
    Removing global namespace pllution
    Reducing duplications into modules and namespaces
    Making the application easier to maintain, extend and test.