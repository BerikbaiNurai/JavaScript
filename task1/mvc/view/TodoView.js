// mvc/view/TodoView.js

export class TodoView {

    constructor(containerId) {
        this.container =
            document.getElementById(containerId);

        this.onAddTodo = null;
        this.onToggleTodo = null;
        this.onDeleteTodo = null;
    }

    render(todos) {

        this.container.innerHTML = `
            <h1>Todo MVC</h1>

            <form id="addForm">
                <input id="todoInput" required />
                <button>Add</button>
            </form>

            <ul>
                ${todos.map(todo => `
                    <li data-id="${todo.id}">
                        <input type="checkbox"
                            ${todo.completed ? 'checked' : ''}
                            data-action="toggle">
                        ${todo.text}
                        <button data-action="delete">
                            Delete
                        </button>
                    </li>
                `).join('')}
            </ul>
        `;

        this.attachEvents();
    }

    attachEvents() {

        // ADD
        const form =
            this.container.querySelector('#addForm');

        form.addEventListener('submit', e => {
            e.preventDefault();

            const input =
                form.querySelector('#todoInput');

            if (this.onAddTodo)
                this.onAddTodo(input.value);

            input.value = '';
        });

        // EVENT DELEGATION
        this.container.addEventListener('click', e => {

            const li = e.target.closest('li');
            if (!li) return;

            const id = Number(li.dataset.id);
            const action = e.target.dataset.action;

            if (action === 'toggle')
                this.onToggleTodo?.(id);

            if (action === 'delete')
                this.onDeleteTodo?.(id);
        });
    }
}