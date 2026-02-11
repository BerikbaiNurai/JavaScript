MyApp.Modules.Core = (function(Utils, Config) {
    // Private variables
    let products = [];
    let cart = [];
    let user = null;

    // Product Management
    function addProduct(id, name, price, category) {
        const product = { id, name, price, category };
        products.push(product);
        updateProductDisplay();
        saveProductsToStorage();
    }

    function removeProduct(id) {
        products = products.filter(p => p.id !== id);
        updateProductDisplay();
        saveProductsToStorage();
    }

    function updateProductDisplay() {
        console.log("Products updated. Total: " + products.length);
    }

    function saveProductsToStorage() {
        if (typeof localStorage !== "undefined") {
            localStorage.setItem("products", JSON.stringify(products));
        }
    }

    // Cart Management
    function addToCart(productId, quantity) {
        const product = products.find(p => p.id === productId);
        if (product) {
            const cartItem = { id: productId, name: product.name, price: product.price, quantity };
            cart.push(cartItem);
            updateCartDisplay();
            saveCartToStorage();
            updateTotal();
        }
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartDisplay();
        saveCartToStorage();
        updateTotal();
    }

    function updateCartDisplay() {
        console.log("Cart updated. Items: " + cart.length);
    }

    function saveCartToStorage() {
        if (typeof localStorage !== "undefined") {
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    }

    function updateTotal() {
        const subtotal = Utils.calculateSubtotal(cart);
        const tax = Utils.calculateTax(subtotal);
        const shipping = Utils.calculateShipping(subtotal, Config.getShippingCost());
        const total = subtotal + tax + shipping - Config.getDiscount();
        console.log("Subtotal: " + Utils.formatPrice(subtotal));
        console.log("Tax: " + Utils.formatPrice(tax));
        console.log("Shipping: " + Utils.formatPrice(shipping));
        console.log("Discount: " + Utils.formatPrice(Config.getDiscount()));
        console.log("Total: " + Utils.formatPrice(total));
    }

    // User Management
    function setUser(name, email, address) {
        user = { name, email, address };
        updateUserDisplay();
        saveUserToStorage();
    }

    function updateUser(name, email, address) {
        if (!user) return;
        if (name) user.name = name;
        if (email) user.email = email;
        if (address) user.address = address;
        updateUserDisplay();
        saveUserToStorage();
    }

    function updateUserDisplay() {
        if (user) {
            console.log("User: " + user.name + " (" + user.email + ")");
        }
    }

    function saveUserToStorage() {
        if (typeof localStorage !== "undefined" && user) {
            localStorage.setItem("user", JSON.stringify(user));
        }
    }

    // Order Processing
    function processOrder() {
        if (!user) {
            console.log("User not set");
            return false;
        }
        if (cart.length === 0) {
            console.log("Cart is empty");
            return false;
        }

        const subtotal = Utils.calculateSubtotal(cart);
        const tax = Utils.calculateTax(subtotal);
        const shipping = Utils.calculateShipping(subtotal, Config.getShippingCost());
        const total = subtotal + tax + shipping - Config.getDiscount();

        const order = {
            id: generateOrderId(),
            user,
            items: cart,
            subtotal,
            tax,
            shipping,
            discount: Config.getDiscount(),
            total,
            date: Utils.getCurrentDate()
        };

        saveOrderToStorage(order);
        clearCart();
        return order;
    }

    function generateOrderId() {
        return "ORD-" + Date.now();
    }

    function saveOrderToStorage(order) {
        let orders = [];
        if (typeof localStorage !== "undefined") {
            const stored = localStorage.getItem("orders");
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

    // Initialization
    function initializeApp() {
        if (typeof localStorage !== "undefined") {
            const storedProducts = localStorage.getItem("products");
            if (storedProducts) products = JSON.parse(storedProducts);

            const storedCart = localStorage.getItem("cart");
            if (storedCart) cart = JSON.parse(storedCart);

            const storedUser = localStorage.getItem("user");
            if (storedUser) user = JSON.parse(storedUser);
        }
        updateProductDisplay();
        updateCartDisplay();
        updateUserDisplay();
        updateTotal();
    }

    // Public API
    return {
        addProduct,
        removeProduct,
        addToCart,
        removeFromCart,
        setUser,
        updateUser,
        processOrder,
        initializeApp
    };
})(MyApp.Utils, MyApp.Config);