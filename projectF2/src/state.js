//модуль будет работать с localStorage
import { addTaskOnServer as apiAddTask } from './api.js';

let tasks = [];

async function addTaskOnServer(text) {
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