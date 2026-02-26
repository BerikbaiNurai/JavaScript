class PaymentStrategy {
    pay(amount) {
        throw new Error("Method must be implemented");
    }
}

class CreditCardPayment extends PaymentStrategy{
    pay(amount) {
        console.log(`Paid $${amount} using Credit Card`);
    }
}

class PayPayPayment extends PaymentStrategy{
    pay(amount) {
        console.log(`Paid $${amount} using PayPal`);
    }
}

class PaymentContext {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    executePayment(amount) {
        this.strategy.pay(amount);
    }
}

const payment = new PaymentContext(new CreditCardPayment());
payment.executePayment(100);

payment.setStrategy(new PayPayPayment());
payment.executePayment(200);