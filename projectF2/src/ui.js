//отрисовка и обновление интерфейса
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
  //нужно ли строку ниже оставлять?
  const tasks = getTasks();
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