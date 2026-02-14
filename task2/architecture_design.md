Application Overview: the app demonstrates modular JS architecture using ES6 modules.

Module Structure:
    Core Modules:
         app.mjs - Main application
        core.mjs - Core functionality
        utils.mjs - Utilities
        constants.mjs - Constants

    Feature Modules:
        advanced_feature.mjs - Dynamically loaded feature
        lazy_component.mjs - Lazy-loaded component

    Design Principle:
        Modules are separated by responsibility.
        Dependencies are declared using import/export.
        No global variables are used.
