var cart = []; //Anti-pattern: global cart array
var user = null; //Anti-pattern: gloabl user object
var products = []; //Anti-pattern: global products array
var discount = 0; //Array-pattern: global discount
var shippingCost = 5; // Anti-pattern: global shipping cost
var taxRate = 0.08; //Anti-pattern: gloabl tax rate

var currency = "USD"; //Anti-pattern: global currency
var language = "en"; //Anti-pattern: gloabl language
var theme = "light"; //Anti-pattern: global theme

function addProduct(id, name, price, category) { //Anti-pattern: directly accesses global products
    var product = { id: id, name: name, price: price, category: category };
    products.push(product); //modifies global variable
    updateProductDisplay(); //tightly coupled with UI display
    saveProductsToStorage(); //directly saves global array
}

function removeProduct(id) { //Anti-pattern: directly modifies global products array
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            products.splice(i, 1);
            break;
        }
    }
    updateProductDisplay(); //tightly coupled
    saveProductsToStorage();
}

function updateProductDisplay() { //Anti-pattern:tightly coupled UI code
    console.log("Products updated. Total: " + products.length);
}

function saveProductsToStorage() { //Anti-pattern: directly accessing global products array
    if (typeof localStorage !== "undefined") {
        localStorage.setItem("products", JSON.stringify(products));
    }
}

function addToCart(productId, quantity) {
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    if (product) {
        var cartItem = { id: productId, name: product.name, price: product.price, quantity: quantity };
        cart.push(cartItem); //Anti-pattern: direct access to global cart
        updateCartDisplay();
        saveCartToStorage();
        updateTotal(); //tightly coupled with calculation functions
    }
}

function removeFromCart(productId) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart.splice(i, 1); //modifies global cart
            break;
        }
    }
    updateCartDisplay();
    saveCartToStorage();
    updateTotal();
}

function updateCartDisplay() { //Anti-pattern: directly coupled with global cart
    console.log("Cart updated. Items: " + cart.length);
}

function saveCartToStorage() {
    if (typeof localStorage !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
}

function updateTotal() { //Anti-pattern: directly uses global cart and discount
    var subtotal = calculateSubtotal();
    var tax = calculateTax(subtotal);
    var shipping = calculateShipping(subtotal);
    var total = subtotal + tax + shipping - discount; // uses global discount
    console.log("Subtotal: " + formatPrice(subtotal));
    console.log("Tax: " + formatPrice(tax));
    console.log("Shipping: " + formatPrice(shipping));
    console.log("Discount: " + formatPrice(discount));
    console.log("Total: " + formatPrice(total));
}

function calculateSubtotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) { //duplication with calculateCartTotal
        total += cart[i].price * cart[i].quantity;
    }
    return total;
}

function calculateCartTotal() { //Duplicate of calculateSubtotal
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }
    return total;
}

function getCartSubtotal() { //Duplicate of calculateSubtotal
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }
    return total;
}

function calculateTax(amount) {
    return amount * taxRate; //directly uses global taxRate
}

function computeTax(amount) { //Duplicate of calculateTax
    return amount * taxRate;
}

function calculateShipping(amount) {
    if (amount > 50) return 0;
    return shippingCost; //global shippingCost
}

function getShippingCost(amount) { //Duplicate of calculateShipping
    if (amount > 50) return 0;
    return shippingCost;
}

function formatPrice(price) { return currency + " " + price.toFixed(2); }
function formatAmount(amount) { return currency + " " + amount.toFixed(2); } //duplicate
function formatMoney(money) { return currency + " " + money.toFixed(2); } //duplicate

function setUser(name, email, address) {
    user = { name: name, email: email, address: address }; //directly modifies global user
    updateUserDisplay();
    saveUserToStorage();
}

function updateUser(name, email, address) {
    if (name) user.name = name;
    if (email) user.email = email;
    if (address) user.address = address;
    updateUserDisplay();
    saveUserToStorage();
}

function updateUserDisplay() {
    if (user) console.log("User: " + user.name + " (" + user.email + ")");
}

function saveUserToStorage() {
    if (typeof localStorage !== "undefined" && user) {
        localStorage.setItem("user", JSON.stringify(user));
    }
}

function setDiscount(value) { discount = value; updateTotal(); } //modifies global
function setShippingCost(cost) { shippingCost = cost; updateTotal(); } //global
function setTaxRate(rate) { taxRate = rate; updateTotal(); } //global
function setCurrency(newCurrency) { currency = newCurrency; updateCartDisplay(); updateProductDisplay(); }
function setLanguage(newLanguage) { language = newLanguage; }
function setTheme(newTheme) { theme = newTheme; }

function validateEmail(email) {
    if (!email || email.indexOf("@") === -1 || email.indexOf(".") === -1) return false;
    return true;
}

function validatePrice(price) {
    if (price === null || price === undefined || price < 0) return false;
    return true;
}

function validateQuantity(quantity) {
    if (quantity === null || quantity === undefined || quantity < 1) return false;
    return true;
}

function getCurrentDate() { return new Date().toISOString(); }
function getTimestamp() { return new Date().getTime(); }

function processOrder() {
    if (!user) { console.log("User not set"); return false; }
    if (cart.length === 0) { console.log("Cart is empty"); return false; }

    var subtotal = calculateSubtotal();
    var tax = calculateTax(subtotal);
    var shipping = calculateShipping(subtotal);
    var total = subtotal + tax + shipping - discount;

    var order = {
        id: generateOrderId(),
        user: user,
        items: cart,
        subtotal: subtotal,
        tax: tax,
        shipping: shipping,
        discount: discount,
        total: total,
        date: getCurrentDate()
    };

    saveOrderToStorage(order);
    clearCart();
    return order;
}

function generateOrderId() { return "ORD-" + Date.now(); }

function saveOrderToStorage(order) {
    var orders = [];
    if (typeof localStorage !== "undefined") {
        var stored = localStorage.getItem("orders");
        if (stored) orders = JSON.parse(stored);
        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));
    }
}

function clearCart() {
    cart = [];
    updateCartDisplay();
    saveCartToStorage();
    updateTotal();
}

function initializeApp() {
    if (typeof localStorage !== "undefined") {
        var storedProducts = localStorage.getItem("products");
        if (storedProducts) products = JSON.parse(storedProducts);

        var storedCart = localStorage.getItem("cart");
        if (storedCart) cart = JSON.parse(storedCart);

        var storedUser = localStorage.getItem("user");
        if (storedUser) user = JSON.parse(storedUser);
    }
    updateProductDisplay();
    updateCartDisplay();
    updateUserDisplay();
    updateTotal();
}