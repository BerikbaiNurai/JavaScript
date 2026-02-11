MyApp.Utils = (function() {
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

    function formatPrice(amount) {
        return MyApp.Config.getCurrency() + " " + amount.toFixed(2);
    }

    function calculateSubtotal(cart) {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    function calculateTax(amount) {
        return amount * MyApp.Config.getTaxRate();
    }

    function calculateShipping(amount, shippingCost) {
        return amount > 50 ? 0 : shippingCost;
    }

    function getCurrentDate() {
        return new Date().toISOString();
    }

    return {
        validateEmail,
        validatePrice,
        validateQuantity,
        formatPrice,
        calculateSubtotal,
        calculateTax,
        calculateShipping,
        getCurrentDate
    };
})();