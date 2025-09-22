const todoInput = document.getElementById("todo-input");
const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");

export function createTaskElement(task) {
  const li = document.createElement("li");
  // создаём структуру li здесь...
  return li;
}

export function renderTask(task) {
  const li = createTaskElement(task);
  todoList.appendChild(li);
}

export function clearList() {
  todoList.innerHTML = "";
}