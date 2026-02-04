"use strict";
const form = document.getElementById("todo-form");
const taskNameInput = document.getElementById("task-name");
const dueDateInput = document.getElementById("due-date");
const todoList = document.getElementById("todo-list");
let todos = loadTodos();
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
function loadTodos() {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
}
function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach(todo => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.onchange = () => toggleTodo(todo.id);
        const span = document.createElement("span");
        span.textContent = `${todo.name} (Due: ${todo.dueDate})`;
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteTodo(todo.id);
        li.append(checkbox, span, delBtn);
        todoList.appendChild(li);
    });
}
function addTodo(name, dueDate) {
    todos.push({
        id: Date.now(),
        name,
        dueDate,
        completed: false
    });
    saveTodos();
    renderTodos();
}
function toggleTodo(id) {
    todos = todos.map(t => t.id === id ? Object.assign(Object.assign({}, t), { completed: !t.completed }) : t);
    saveTodos();
    renderTodos();
}
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}
form.onsubmit = (e) => {
    e.preventDefault();
    addTodo(taskNameInput.value, dueDateInput.value);
    form.reset();
};
renderTodos();
