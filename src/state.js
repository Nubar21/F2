//управление локальным состоянием
import { addTaskOnServer as apiAddTask } from './api.js';

class Manager {
  constructor() {
    this.tasks = [];
  }
//сохраняет текущие задачи в localStorage в виде строки JSON
  saveLocalTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
//загружает состояние из localStorage 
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

  // Установка задач
  setTasks(newTasks) {
    this.tasks = newTasks;
    this.saveLocalTasks();
  }
}

export const stateManager = new Manager();
//отвечает за добавление новой задачи и синхронизацию этой задачи с сервером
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
    this.tasks = this.tasks.filter(t => t !== newTask);
    this.saveLocalTasks();
    throw error;
  }
}