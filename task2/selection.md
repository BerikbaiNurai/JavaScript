<!-- SCENARIO01 -->
Problem Summary: Only one configuration manager must exist in the system.
Selected Pattern Family: Creational
Selected Specific Pattern: Singleton
Why this Family: Creational pattern control object creation (Ch.6). The problem is about limiting object instances.
Why this Pattern: Singleton (Ch.7) ensures one instance with global access. This exactly matches the requirement.
Alternative Considered: Factory Method it creates different objects, but here we need only one object.

<!-- SCENARIO02 -->
Problem Summary: UI components must update automatically when state changes.
Selected Pattern Family: Behavioral
Selected Specific Pattern: Observer
Why this Family: Behavioral patterns manage communication (Ch.6). The problem is about object interaction.
Why this Pattern: Observer (Ch.7) notifies many objects when state changes. This fits the scenario.
Alternative Considered: Mediator it controls communication, but here we only need notifications.

<!-- SCENARIO03 -->
Problem Summary: A complex system should be accessed through one simple interface.
Selected Pattern Family: Structural 
Selected Specific Pattern: Facade
Why this Family: Structural patterns onganize class relationships (Ch.6).
Why this Pattern: Facade (Ch.7) provides a simple interface to a complex subsystem.
Alternative Considered: Adapter it solves interfcae incompatibility, not complexity.

<!-- SCENARIO04 -->
Problem Summary: The system must switch between different payment methods at runtime.
Selected Pattern Family: Behavioral
Selected Specific Pattern: Strategy
Why this Family: Behavioral patterns manage algorithms and behavior (Ch.6).
Why this Pattern: Strategy (Ch.7) allows changing algorithms dynamically through a common interface.
Alternative Considered: Factory Method it creates objects, but doesn't manage behavior swithching.

<!-- SCENARIO05 -->
Problem Summary: Many similar objects must share data to solve memory.
Selected Pattern Family: Structural
Selected Specific Pattern: Flyweight
Why this Family: Structural patterns deal with object composition and optimization (Ch.6).
Why this Pattern: Flyweight (Ch.7) shares intrinsic data between objects to reduce memory use.
Alternative Considered: Prototype cloning objects doesn't reduce shared memory usage.

<!-- SCENARIO06 -->
Problem Summary: A request passes through several handlers until one processes it.
Selected Pattern Family: Behavioral
Selected Specific Pattern: Chain of Responsibility 
Why this Family: Behavioral patterns manage control flow between objects (Ch.6).
Why this Pattern: Chain of Responsibility (Ch.7) passes a request along a chain of handlers.
Alternative Considered: Mediator it centralized communication, but we need sequential handling.