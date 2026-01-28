Task1: Code Analysis and Pattern Identification

In this task, I analyzed the legacy JavaScript code and identified three code structures that may represent design patterns. 

First structure - Object-based User Manager: This structure uses a single object called userManager that stores users and methods together. Context: This structure is used when we need one place to manage users in a simple application. Problem: We need to store users and provide functions to add, find and get users, but we want everything grouped in one manager. Solution: An object literal is used to combine data (users array) and methods (addUser, finduser, getAllUsers). This creates a central place to manage user data.

Second structure - Factory Function: This structure uses the function createUserManager() to create a new user manager. Context: This is used when we need to create multiple user managers with the same structure. Problem: If we create objects manually many times, the code becomes repetitive and harder to maintain. Solution: A factory function returns a new object with methods. Each time we call the function, we get a new manager with its own private users array. This improves reusability and encapsulation.

Third structure - Singleton with Module Pattern: This structure uses an IIFE and getInstance(). Context:This is used when the application must have only one user manager shared everywhere. Problem: If many instances of user manager exist, user data can become inconsistent. Solution: The code creates only one instance. The users array is private inside the closure. The getInstance() method always returns the same object. This combines data hiding and controlled instance creation.


Task2: Rule of Three Evaluation 

According to the Rule of Three, a design pattern must appear in at least three independent implementations to be considered a true pattern in this context. In the provided code, each identified structure appears only once. The object-based manager appears only in the first implementation. The factory function appears only in the second implementation. The singleton structure appears only in the third implementation. Because none of these structures appear three times in different implementations, they cannot be considered proven patterns in this code example. Therefore, all of them should be treated as proto-patterns in this task. They may represent real patterns in theory, but here they are not repeated enough.


Task3: Pattern vs Proto-Pattern Classification

The factory function and singleton are known design patterns is software development. The singleton pattern is also described in classic pattern catalogs like the GoF patterns. The module-style structure with closure is also widely used in JS. However, in this lab task , these structures appear only one time each. Because of this, they don't pass the Rule of Three. For this reason, they should be classified as proto-patterns in this specific analysis. The first object-based manager is more like a simple code structure. It organizes data and methods together, but it does not clearly follow a formal pattern. So it can also be seen as a proto-pattern or just a structural approach, not a fully defined pattern. In conslusion, all identified structures show pattern-like ideas, but in this code they are not repeated enough. That is why they are classified as proto-patterns.