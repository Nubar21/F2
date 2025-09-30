//управление локальным состоянием
import { addTaskOnServer as apiAddTask } from './api.js';

class Manager {
  constructor() {
    this.tasks = [];
  }
  
  let tasks = [];

// Сохранение задач в localStorage
function saveLocalTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(this.tasks));
}

loadLocalTasks() {
    const tasksData = localStorage.getItem('tasks');
    if (tasksData) {
      this.tasks = JSON.parse(tasksData);
    }
  }

  // Получение всех задач
  getTasks() {
    return this.tasks;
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

    this.tasks.push(newTask);
    this.saveLocalTasks();

  try {
    const savedTask = await apiAddTask(newTask);
    Object.assign(newTask, savedTask);
    this.saveLocalTasks();
    return newTask;
  } catch (error) {
    // Если ошибка, удаляем из массива
    tasks = tasks.filter(t => t !== newTask);
    saveLocalTasks();
    throw error;
  }
}