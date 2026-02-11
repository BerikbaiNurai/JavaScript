Lab_04:

Task2: 
Legacy e-commerce code refactored using: Module Pattern and namespace pattern.

Before:
    Multiple global variables (`cart`, `user`, `products` , etc.)
    Tightly coupled functions
    Duplication code
    No structure or encapsulation

After:
    All variables encapsulated in odules
    Public API exposes only needed methods
    Utilities separated (validation and formatting)
    Configurations centralized
    Namespaces prevent gloabl pollution: `MyApp..Modules`, `MyApp.Utils`
    Code is maintainable and organized

Benefits:
    Eliminates global namespace pollution
    Improves readability
    Reduces code duplication
    Easier to extend and maintain.    