import { taxRate } from "./config.mjs";

export class Product {
    #id;
    #name;
    #price;

    constructor (id, name, price) {
        this.#id = id;
        this.#name = name;
        this.#price = price;
    }

    get price () {
        return this.#price;
    }
}

export class Cart {
    #items = [];

    addItem (product, guantity) {
        this.#items.push({ product, guantity});
    }

    getSubTotal() {
        return this.#items.reduce(
            (total, item) => total + item.product.price * item.guantity,
            0
        );
    }

    getTax() {
        return this.getSubTotal() * taxRate;
    }

    getTotal() {
        return this.getSubTotal() + this.getTax();
    }
}