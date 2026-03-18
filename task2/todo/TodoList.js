import { EventDelegator } from "../delegate/EventDelegator.js";

export class TodoList {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.items = new Map();
    this.idCounter = 0;

    this.delegator = new EventDelegator(`#${containerId}`);
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    this.delegator.on("toggle", ({ id, completed }) => {
      this.toggleItem(id, completed);
    });

    this.delegator.on("delete", ({ id }) => {
      this.deleteItem(id);
    });

    this.delegator.on("edit", ({ id }) => {
      this.startEditing(id);
    });

    this.delegator.on("priority", ({ id, priority }) => {
      this.setPriority(id, priority);
    });

    this.delegator.on("edit-start", ({ id }) => {
      this.startEditing(id);
    });
  }

  addItem(text, priority = "normal") {
    const id = `todo-${++this.idCounter}`;

    const item = {
      id,
      text,
      completed: false,
      priority,
    };

    this.items.set(id, item);
    this.renderItem(item);

    return id;
  }

  renderItem(item) {
    const div = document.createElement("div");

    div.className = `todo-item priority-${item.priority}`;
    div.dataset.id = item.id;

    div.innerHTML = `
      <input type="checkbox" data-action="toggle">
      <span class="todo-text">${item.text}</span>

      <div>
        <button data-action="priority" data-priority="high">High</button>
        <button data-action="priority" data-priority="normal">Normal</button>
        <button data-action="priority" data-priority="low">Low</button>
        <button data-action="edit">Edit</button>
        <button data-action="delete">Delete</button>
      </div>
    `;

    this.container.appendChild(div);
  }

  toggleItem(id, completed) {
    const item = this.items.get(id);
    if (!item) return;

    item.completed = completed;

    const element = this.container.querySelector(`[data-id="${id}"]`);
    element.classList.toggle("completed", completed);
  }

  deleteItem(id) {
    this.items.delete(id);

    const element = this.container.querySelector(`[data-id="${id}"]`);
    element.remove();
  }

  setPriority(id, priority) {
    const item = this.items.get(id);
    if (!item) return;

    item.priority = priority;

    const element = this.container.querySelector(`[data-id="${id}"]`);
    element.className = `todo-item priority-${priority}`;
  }

  startEditing(id) {
    const item = this.items.get(id);
    if (!item) return;

    const element = this.container.querySelector(`[data-id="${id}"]`);
    const span = element.querySelector(".todo-text");

    const input = document.createElement("input");
    input.value = item.text;

    input.addEventListener("blur", () => {
      item.text = input.value;
      span.textContent = item.text;
      input.replaceWith(span);
    });

    span.replaceWith(input);
    input.focus();
  }

  generateItems(count = 1000) {
    const priorities = ["high", "normal", "low"];

    for (let i = 1; i <= count; i++) {
      this.addItem(`Task #${i}`, priorities[i % 3]);
    }
  }
}