export class ViewModel {

    constructor() {
        this._bindings = new Map();
    }

    defineProperty(name, initialValue) {

        let value = initialValue;
        const subscribers = new Set();

        Object.defineProperty(this, name, {
            get() {
                return value;
            },
            set(newValue) {
                const oldValue = value;
                value = newValue;

                subscribers.forEach(fn =>
                    fn(newValue, oldValue)
                );
            }
        });

        this._bindings.set(name, subscribers);
    }

    $watch(name, callback) {
        this._bindings.get(name)?.add(callback);
    }
}