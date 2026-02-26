<!-- SNIPPET_01 -->
Pattern Family: Creational
Specific Pattern: Singleton
Evidence:
    if (DatabaseConnection._instance) {
        return DatabaseConnection._instance;
    }
Book Reference: Ch.6 (Creational), Ch.7 (Singleton)
Reasoning: Creational patterns control object creation. This code allows only instance of the class. It always returns the same object. This matches Singleton: one class, one instance, global access.

<!-- SNIPPET_02 -->
Pattern Family: Behavioral
Specific Pattern: Observer
Evidence:
    subscribe(event, callback)
    publish(event, data)
Book Reference: Ch.6 (Behavioral), Ch.7 (Observer)
Reasioning: Behavioral patterns manage communication. Here, subscribers get updates when an event happens. This matches Observer: objects are notified about changes.

<!-- SNIPPET_03 -->
Pattern Family: Structural
Specific Pattern: Facade
Evidence:
    this._auth = new AuthService();
    login(token) { ... }
Book Reference: Ch.6 (Structural), Ch.7 (Facade)
Reasioning: Structural patterns organize classes. This class hides complex services behind one method. This matches Facade: simple interface to a complex system.

<!-- SNIPPET_04 -->
Pattern Family: Creational
Specific Pattern: Factory Method
Evidence:
    function createNotifier(type) {
        switch (type) {
            case 'sms': return new SMSNotifier();
        }
    }
Book Reference: Ch.6 (Creational), Ch.7 (Factory)
Reasioning: Object creation depends on input. The user doesn't create objects directly. This matches Factory Method.

<!-- SNIPPET_05 -->
Pattern Family: Structural
Specific Pattern: Decorator
Evidence:
    constructor(logger){
        this._logger = logger;
    }
Book Reference: Ch.6 (Structural), Ch.7 (Decorator)
Reasioning: The class wraps another object and adds new behavior. This matches Decorator: add behavior without changing the original class.

<!-- SNIPPET_06 -->
Pattern Family: Creational
Specific Pattern: Prototype
Evidence:
    vehiclePrototype.clone();
Book Reference: Ch.6 (Creational), Ch.7 (Prototype)
Reasioning: Objects are created by cloning another object. This matches Prototype.

<!-- SNIPPET_07 -->
Pattern Family: Behavioral
Specific Pattern: Chain of Responsibility
Evidence:
    this.next.handle(ticket);
Book Reference: Ch.6 (Behavioral)
Reasioning: The request moves through several handlers. One of them processess it. This matches Chain of Responsibility.

<!-- SNIPPET_08 -->
Pattern Family: Behavioral
Specific Pattern: Command
Evidence:
    execute()
    undo()
Book Reference: Ch.6 (Behavioral), Ch.7 (Command)
Reasioning: Actions are saved in objects with execute and undo methods. This matches Command pattern.

<!-- SNIPPET_09 -->
Pattern Family: Structural
Specific Pattern: Flyweight
Evidence:
    if (!this._types[key]) {
        this._types[key] = new TreeType(...);
    }
Book Reference: Ch.6 (Structural), Ch.7 (Flyweight)
Reasioning: Objects share common data to save memory. This matches Flyweight.

<!-- SNIPPET_10 -->
Pattern Family: Behavioral
Specific Pattern: Mediator
Evidence:
    this.room.send(...)
Book Reference: Ch.6 (Behavioral), Ch.7 (Mediator)
Reasioning: Objects communicate through one central class. This matches Mediator.