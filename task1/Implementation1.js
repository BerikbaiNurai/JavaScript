const taskManager1 = {
    tasks: [],

    addTask: function(task) {
        this.tasks.push(task);
    },

    removeTask: function(task) {
        this.tasks = this.tasks.filter(t => t !== task);
    },

    listTasks: function() {
        return this.tasks;
    }
};

taskManager1.addTask("Work");
taskManager1.addTask("Study");
console.log(taskManager1.listTasks());