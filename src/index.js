import './styles.css';
import { addTaskOnServer, loadTasksFromServer, updateTask, deleteTask, handleError } from './api.js';
import { todoForm, todoList, createTaskElement, renderTask, clearList, todoInput } from './ui.js';
import { stateManager } from './state.js';

// Отправка формы — добавление задачи
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = todoInput.value.trim();
  if (title !== "") {
    const task = {
      id: Date.now(),
      title: title,
      completed: false
    };
    renderTask(task);
    todoInput.value = "";
  }
});

// Отметка задачи выполненной/не выполненной
todoList.addEventListener("change", async function (e) {
  if (e.target && e.target.type === "checkbox") {
    const li = e.target.closest("li");
    if (!li) {
      return;
    }
    const id = Number(li.getAttribute("data-id"));
    const task = stateManager.getTasks.find((t) => t.id === id);
    if (!task) {
      return;
    }

    task.completed = e.target.checked;

    if (task.completed) {
      li.classList.add("completed");
    } else {
      li.classList.remove("completed");
    }

    updateTask(task);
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
//загрузка задачи с сервера
async function loadTasks() {
  try {
    const serverTasks = await loadTasksFromServer();
    stateManager.setTasks(serverTasks);
    clearList();
    const tasks = stateManager.getTasks();
    tasks.forEach(task => renderTask(task));
  } catch (error) {
    console.error("Ошибка при загрузке задач", error);
    alert("Не удалось загрузить задачи");
  }
}

// При загрузке страницы загружаем задачи с API
loadTasks();