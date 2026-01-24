function TaskManager2() {
    this.tasks = [];
}

TaskManager2.prototype.addTask = function(task) {
    this.tasks.push(task);
};

TaskManager2.prototype.removetasks = function(task) {
    this.tasks = this.tasks.filter(t => t !== task);
};

TaskManager2.prototype.listTasks = function() {
    return this.tasks;
};

const tm2 = new TaskManager2();
tm2.addTask("Eat");
console.log(tm2.listTasks());