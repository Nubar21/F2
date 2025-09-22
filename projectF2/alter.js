import { renderTask, clearList, showSpinner } from "./ui.js";
import { addTaskOnServer, API_BASE } from "./api.js";

const todoList = document.getElementById("todo-list");
const spinner = document.getElementById("spinner");
const todoInput = document.getElementById("todo-input");
const todoForm = document.getElementById("todo-form");

let tasks = [];

async function loadTasks() {
  showSpinner(spinner, true);
  try {
    const response = await fetch(API_BASE);
    if (!response.ok) throw new Error(`Ошибка сети ${response.status}`);

    const data = await response.json();
    tasks = data.todos;

    clearList(todoList);
    tasks.forEach(task => renderTask(task, todoList));
  } catch (e) {
    alert("Не удалось загрузить задачи. Проверьте соединение с интернетом.");
    console.error(e);
  } finally {
    showSpinner(spinner, false);
  }
}

todoForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    alert("Нужно ввести задачу");
    return;
  }
  const newTask = {
    id: Date.now(), // лучше уникальный id или от сервера
    todo: text,
    completed: false,
    userId: 5,
  };

  tasks.push(newTask);
  renderTask(newTask, todoList);
  todoInput.value = "";

  try {
    await addTaskOnServer(newTask);
    // при желании обновить id из ответа сервера
  } catch (error) {
    alert("Ошибка добавления задачи на сервер");
    console.error(error);
    // удаляем задачу из массива и UI локально
    tasks = tasks.filter(t => t.id !== newTask.id);
    const li = todoList.querySelector(`li[data-id='${newTask.id}']`);
    if (li) li.remove();
  }
});

// Аналогично обработчики для чекбокса и удаления задачи...

loadTasks();