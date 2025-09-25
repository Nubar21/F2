//отрисовка и обновление интерфейса
export const todoInput = document.getElementById("todo-input");
export const todoForm = document.getElementById("todo-form");
export const todoList = document.getElementById("todo-list");
export const spinner = document.getElementById("spinner");

export function createTaskElement(task) {
  const li = document.createElement("li");
  li.textContent = task.todo;
  li.setAttribute("data-id", task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-control";
  checkbox.checked = task.completed;

  // Вставляем чекбокс перед текстом
  li.textContent = "";
  li.appendChild(checkbox);
  li.appendChild(document.createTextNode(" " + task.todo));

  if (task.completed) {
    li.classList.add("completed");
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Удалить";
  deleteBtn.className = "btn";
  li.appendChild(deleteBtn);

  return li;
}

export function renderTask(task) {
  const li = createTaskElement(task);
  todoList.appendChild(li);
  //нужно ли строку ниже оставлять?
  // const tasks = getTasks();
}

export function clearList() {
  todoList.innerHTML = "";
}

//код от ИИ
import { getTasks } from './state.js';

export function addTaskToUI(task) {
  // добавить новую задачу в DOM
}

export function updateTaskInUI(task) {
  // обновить задачу в DOM
}

export function removeTaskFromUI(taskId) {
  // удалить задачу из DOM
}