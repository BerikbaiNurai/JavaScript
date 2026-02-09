<!-- Global Namespace Pollution -->
Unfavorable situation: Hidden dependencies and naming conflicts.
How to fix: Apply namespace pattern (Ch.11) to group variables and modern pattern (Ch.7) to encapsulate state.

<!-- Modifying Object.prototype -->
Unfavorable situation: Unexpected side effects affecting all objects.
How to fix: Use utility modules instead of modifying built-in prototypes. (Ch.4 and 7).

<!-- Code Duplication -->
Unfavorable situation: Multiple implementation of the same logic.
How to fix: Refactor duplicated logic into reusable modules (Ch.7 Modular pattern). 

<!-- Tight Coupling -->
Unfavorable situation: Functions depend on global state and  each other.
How to fix: Encapsulate related functionality into modules and expose only public APIs. (Ch.7).

<!-- String-based setTimeout / setInterval -->
Unfavorable situation: Implicit eval execution causes security and performance risks.
How to fix: Pass function references instead of strings. (Ch.4).

<!-- document.write Usage -->
Unfavorable situation: Unstable and unsafe DOM manipulation.
How to fix: Use standard DOM APIs or framework-based rendering.

<!-- Scattered Configuration -->
Unfavorable situation: Inconsistent configuration management.
How to fix: Create a dedicated configuration module under a namespace. (Ch.11).