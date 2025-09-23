import { addTaskOnServer, API_BASE, updateTask, deleteTask } from './api.js';
import { createTaskElement, clearList } from './ui.js';

let tasks = [];
export const spinner = document.getElementById("spinner");

// Сохранение задач в localStorage
function saveLocalTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// где-то в функции обновления списка:
const taskElement = createTaskElement(task);
todoList.appendChild(taskElement);

// Отправка формы — добавление задачи
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  addTask();
});

// Отметка задачи выполненной/не выполненной
todoList.addEventListener("change", async function (e) {
  if (e.target && e.target.type === "checkbox") {
    const li = e.target.closest("li");
    if (!li) return;
    const id = Number(li.getAttribute("data-id"));
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.completed = e.target.checked;

    if (task.completed) {
      li.classList.add("completed");
    } else {
      li.classList.remove("completed");
    }

    await updateTask(task);
  }
});

// Удаление задачи по кнопке
todoList.addEventListener("click", function (e) {
  if (e.target && e.target.classList.contains("btn")) {
    const li = e.target.closest("li");
    if (!li) return;
    const id = Number(li.getAttribute("data-id"));
    deleteTask(id);
  }
});

// При загрузке страницы загружаем задачи с API
loadTasks();