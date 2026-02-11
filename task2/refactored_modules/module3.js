MyApp.Config = (function() {
    let currency = "USD";
    let language = "en";
    let theme = "light";
    let discount = 0;
    let shippingCost = 5;
    let taxRate = 0.08;

    function setCurrency(newCurrency) {
        currency = newCurrency;
    }

    function getCurrency() {
        return currency;
    }

    function setLanguage(newLanguage) {
        language = newLanguage;
    }

    function getLanguage() {
        return language;
    }

    function setTheme(newTheme) {
        theme = newTheme;
    }

    function getTheme() {
        return theme;
    }

    function setDiscount(value) {
        discount = value;
    }

    function getDiscount() {
        return discount;
    }

    function setShippingCost(cost) {
        shippingCost = cost;
    }

    function getShippingCost() {
        return shippingCost;
    }

    function setTaxRate(rate) {
        taxRate = rate;
    }

    function getTaxRate() {
        return taxRate;
    }

    return {
        setCurrency,
        getCurrency,
        setLanguage,
        getLanguage,
        setTheme,
        getTheme,
        setDiscount,
        getDiscount,
        setShippingCost,
        getShippingCost,
        setTaxRate,
        getTaxRate
    };
})();