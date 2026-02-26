class StateManager {
    constructor(){
        this.observers = [];
        this.state = null;
    }

    subscribe(observer) {
        this.observers.push(observer);
    }

    setState(newState){
        this.state = newState;
        this.notify();
    }

    notify(){
        this.observers.forEach (observer => observer.update(this.state));
    }
}

class UIComponent {
    constructor(name) {
        this.name = name;
    }

    update(state) {
        console.log (`${this.name} update with state: ${state}`);
    }
}

const stateManager = new StateManager();

const header = new UIComponent("Header");
const sidebar = new UIComponent("Sidebar");

stateManager.subscribe(header);
stateManager.subscribe(sidebar);

stateManager.setState("User Logged In");