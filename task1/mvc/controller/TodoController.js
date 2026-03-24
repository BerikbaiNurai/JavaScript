// mvc/controller/TodoController.js

import { TodoModel } from '../model/TodoModel.js';
import { TodoView } from '../view/TodoView.js';

export class TodoController {

    constructor(containerId) {

        this.model = new TodoModel();
        this.view = new TodoView(containerId);

        // View → Controller
        this.view.onAddTodo =
            text => this.model.addTodo(text);

        this.view.onToggleTodo =
            id => this.model.toggleTodo(id);

        this.view.onDeleteTodo =
            id => this.model.deleteTodo(id);

        // Model → View
        this.model.subscribe(
            todos => this.view.render(todos)
        );

        // first render
        this.view.render(this.model.getTodos());
    }
}