//управление локальным состоянием
import { addTaskOnServer as apiAddTask } from './api.js';

let tasks = [];

// Сохранение задач в localStorage
function saveLocalTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

async function addTaskState(text) {
  if (!text.trim()) {
    throw new Error("Нужно ввести задачу");
  }

  // Создаём локальный объект задачи
  const newTask = {
    id: Date.now(),  // временный ID, подменится сервером
    todo: text,
    completed: false,
    userId: 5,
  };

  tasks.push(newTask);
  saveLocalTasks();

  try {
    // Вызываем функцию из api.js, которая делает запрос на сервер
    const savedTask = await apiAddTask(newTask);

    // Обновляем локальный task (например, подставляем id, полученный с сервера)
    Object.assign(newTask, savedTask);

    saveLocalTasks();
    return newTask;
  } catch (error) {
    // Если ошибка, удаляем из массива
    tasks = tasks.filter(t => t !== newTask);
    saveLocalTasks();
    throw error;
  }
}

//код от ИИ

export function setTasks(newTasks) {
  tasks = newTasks;
}

export function getTasks() {
  return tasks;
}

export function addTask(task) {
  tasks.push(task);
}

export function updateTask(updatedTask) {
  const index = tasks.findIndex(t => t.id === updatedTask.id);
  if (index !== -1) tasks[index] = updatedTask;
}

export function removeTask(taskId) {
  tasks = tasks.filter(t => t.id !== taskId);
}