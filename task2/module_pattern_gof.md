<!-- Module Pattern -->

<!-- Pattern Name -->
Module Pattern

<!-- Description -->
The Module pattern is a design pattern used in JavaScript to organize code. It helps create private variables and expose public methods. This pattern improves code structure and safety.

<!-- Context Outline -->
The Module Pattern is useful when:
    Working with large JavaScript applications
    Avoiding global variables
    Hiding internal logic
    Creating reusable code modules

<!-- Problem Statement -->
JavaScript originally placed variables in the global scope. This caused problems such as:   
    Global namespace pollution
    Name conflicts
    Poor code organization
    lack of data encapsulation

The Module Pattern solves these problems.

<!-- Solution -->
The Module Pattern uses a function to create a private scope. Inside the function, private variables and methods are defined. The function returns an object that contains public methods. This object becomes the module.

<!-- Design -->
The design is based on closures:
    Private members exist inside the function
    Public members are returned as an object
    Only returned members are accessible from outside

<!-- Implementation -->
To implement the Module Pattern:
    Create an IIFE
    Define private variables and functions
    Return an object with public methods

<!-- Illustrations -->
Module Structure:
    Private data - Module Function - Public API
    Only the public API is accessible from outside.

<!-- Examples -->
Examples are provided in the file `module_example.js`.

<!-- Consequences -->

<!-- Benefits -->
Better encapsulation
Reduced global variables
Clear structure
Improved maintainability

<!-- Trade-offs -->
More complex syntax
Harder debugging
Not needed when ES6 modules are available

<!-- Corequisites -->
The Module Pattern often works with:
    Namespace Pattern
    Revealing Module Pattern

<!-- Relations -->
Related patterns include:
    Revealing Module Pattern
    Namespace Pattern

<!-- Known Usage -->
The Module Pattern was used in jQuery, Dojo Toolkit, and early JavaScript frameworks.

<!-- Discussion -->
The Module Pattern was very important before ES6 modules. Today ES6 modules are easier and clear. However, the Module Pattern is still useful for understanding closures and design patterns in JavaScript.