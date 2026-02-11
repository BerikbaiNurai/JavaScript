<!-- Anti-Patterns Identification -->
After anayzing the legacy code, I found the following anti-patterns:

1.Global Namespace Pollution: Multiple global variables: `cart`, `user`, `products`, `discount`, `shippingCost`, `taxRate`, `currency`, `language`, `theme`. This can cause conflicts and makes the code hard to maintain.

2.Tightly Coupled Functions: Functions like `addToCart` directly call `updateCartDisplay`, `saveCartToStorage` and `updateTotal`. `processOrder` calls multiple global functions and variables at the same time. Makes testing and modification difficult.

3.Code Duplication: Multiple functions calculate totals: `calculateSubtotal`, `calculateCartTotal`, `getCartSubTotal`. Formatting functions are duplicated: `formatPrice`, `formatAmount`, `formatMoney`. Tax and shipping calculations are repeated: `calculateTax` / `computeTax`, `calculateSgipping` / `getShippingCost`.

4.Lack of Structure and Organization: All functions are in the global scope. There is no separation of concerns between product management, cart, user and configuration.

5.No Encapsulation: All data is global and can be modified anywhere. No private variables or protected functions.

6.Direct Global Variable Access: Functions directly use global arrays like `cart` and `products`. Makes the code error-prone.


<!-- Refactoring Plan -->
I plan to refactor the code using the Module Pattern and Namespace Pattern as follow:

<!-- Module Pattern Refactoring  -->

1.Create three modules:
Module 1: Core functionality.
Module 2: Utility functions.
Module 3: Configuration or constants.

2.Each module will:
Use IIFE to create private scope.
Expose only necessary public functions.
Avoid global variables.

3.Benefits:
Encapsulation of variables.
Clear separation of concerns.
Easier testing and maintenance.

<!-- Namescape Pattern Application -->

1.Create a namespace object
const MyApp = MyApp || {};
MyApp . Modules = MyApp . Modules || {};
MyApp . Utils = MyApp . Utils || {};

2.Organize modules under the namespace:
MyApp.Modules.Core - Core functionality module.
MyApp.Utils - Utility functions module.
MyApp.Config - Configuration module.

3.Benefits:
Prevents global namespace pollution.
Organizes code in logical hierarchy.
Makes it easy to extend the app in the future.

<!-- Summary of Planned Refactoring -->
After the pkanned refactoring, the legacy code will:
Eliminate global variables by movingthem into modules.
Remove tightly coupled functions by creating clear module interfaces.
Reduce code duplication by centralizing repeated functions in utility modules.
Use modules and namespaces to organize the code for better maintainability and readability.