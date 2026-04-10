let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build a TODO App', completed: false }
];

module.exports = {
    getAll: () => todos,
    add: (task) => todos.push({ id: Date.now(), task, completed: false }),
    delete: (id) => {
        todos = todos.filter(todo => todo.id !== parseInt(id));
    }
};