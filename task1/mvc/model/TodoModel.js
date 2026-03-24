// mvc/model/TodoModel.js

export class TodoModel {

    constructor() {
        this.todos = [];
        this.observers = [];
    }

    // subscribe view
    subscribe(observer) {
        this.observers.push(observer);
    }

    unsubscribe(observer) {
        this.observers =
            this.observers.filter(o => o !== observer);
    }

    notify() {
        this.observers.forEach(
            observer => observer(this.todos)
        );
    }

    // ADD TODO
    addTodo(text) {
        const todo = {
            id: Date.now(),
            text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.push(todo);
        this.notify();
    }

    // TOGGLE
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.notify();
        }
    }

    // DELETE
    deleteTodo(id) {
        this.todos =
            this.todos.filter(t => t.id !== id);
        this.notify();
    }

    // EDIT
    updateTodo(id, text) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.text = text;
            this.notify();
        }
    }

    getTodos() {
        return [...this.todos];
    }
}