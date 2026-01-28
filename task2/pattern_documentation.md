Task1:

I selected the Singleton Pattern from Lab1.1 I chose this pattern because it controls object creation and ensures that only instance exists in the system. This is important when one shared resource is needed, like a database or configuration manager.


Task2:

Pattern name: Singleton Pattern 

Context: This pattern is used when an application needs exactly one object to manage shared data or resources. It is useful for logging systems, databases, configuration settings, or user session managers.

Problem: It multiple objects of the same type are created, data can become inconsistent. Different parts of the program may work with different copies of the same data. This can cause errors and make the system hard to control.

Solution: The Singleton Pattern ensures that only one instance of an object is created. A special method (usually called getInstance) checks if the instance exists. If not it creates it. If it already exists, it returns the same object. This way, all parts of the application use the same instance.

Example: Example.js

Consequences: Benefits: The pattern provides controlled access to a shared object. It saves memory because only one instance is created. It also keeps data consistent across the system. Drawbacks: It can make testing harder because the object is global. It may also created tight coupling between parts of the system. When to use: use when only one shared instance is needed. When to avoid: Avoid when multiple independent objects are required.


Task3:

In new_scenario.js, the Singleton Pattern is used to manage application settings. Instead of users or database data, the pattern controls configurtion like theme and language. The structure is the same, but the context is different. This shows how the same pattern can solve different problems.