// Main application file
MyApp.Modules.Core.initializeApp();

//Example usage
MyApp.Modules.Core.addProduct(1, "Laptop", 999.99, "Electronics");
MyApp.Modules.Core.addProduct(2, "Mouse", 29.99, "Electronics");
MyApp.Modules.Core.addProduct(3, "Keyboard", 79.99, "Electronics");

MyApp.Modules.Core.setUser (" John Doe" , " john@example .com" , "123 Main St ");

MyApp.Modules.Core.addToCart (1 , 1);
MyApp.Modules.Core.addToCart (2 , 2);
MyApp.Modules.Core.addToCart (3 , 1);

MyApp.Config.setDiscount(50);

const order = MyApp.Modules.Core.processOrder();
console.log("order processed:", order);