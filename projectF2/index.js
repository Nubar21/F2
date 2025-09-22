import {
  addTaskOnServer,
  API_BASE
} from './api.js';
import { createTaskElement,
  clearList
 } from './ui.js';

let tasks = [];
const todoInput = document.getElementById("todo-input");
const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
//спиннер
export const spinner = document.getElementById("spinner");

// Сохранение задач в localStorage
function saveLocalTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Загрузка задач с API при запуске
async function loadTasks() {
  spinner.style.display = "block";
  try {
    const response = await fetch(API_BASE);
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    tasks = data.todos; // массив задач от API
    console.log(tasks);
    todoList.innerHTML = ""; // очистка тех задач, которые в браузере находятся прямо сейчас, чтобы были только актуальные данные от сервера
    for (const task of tasks) {
      createTaskElement(task);
    }
  } catch (error) {
    console.error("Ошибка загрузки задач:", error); //если ошибка от сервера
    //обработка ошибок сети
    alert("Не удалось загрузить задачи. Проверьте соединение с интернетом.");
  } finally {
    spinner.style.display = "none"; // скрытие спиннера
  }
}

// Добавление задачи через API
//эта функция была вынесена в модуль api.js
async function addTask() {
  const text = todoInput.value.trim();
  if (!text) {
    alert("Нужно ввести задачу");
    return;
  }

  const newTask = {
    id: 1,
    todo: text,
    completed: false,
    userId: 5,
  };

  tasks.push(newTask);
  createTaskElement(newTask);
  todoInput.value = "";

  try {
    await addTaskOnServer(newTask);
    saveLocalTasks(tasks);
  } catch (error) {
    console.error("Ошибка добавления задачи:", error);
    alert(error.message);
    deleteTask(newTask.id); // удаляем задачу из UI и локального массива при ошибке добавления на сервер
  }
}

// Обновление задачи
async function updateTask(task) {
  try {
    const response = await fetch(`${API_BASE}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: task.completed }),
    });
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    await response.json(); // Можно обработать ответ, если нужно
  } catch (error) {
    console.error("Ошибка обновления задачи:", error);
    alert("Не удалось обновить задачу. Проверьте соединение с интернетом.");
  }
}

// Удаление задачи через API
async function deleteTask(id) {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
    });
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    await response.json();

    // Обновляем UI и локальный массив
    tasks = tasks.filter((t) => t.id !== id);
    const li = todoList.querySelector(`li[data-id='${id}']`);
    if (li) li.remove();
  } catch (error) {
    console.error("Ошибка удаления задачи:", error);
    alert("Не удалось удалить задачу. Проверьте соединение с интернетом.");
  }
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

