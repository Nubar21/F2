//только запросы к серверу
import { spinner } from './ui.js'

// Базовый URL API
export const API_BASE = "https://jsonplaceholder.typicode.com";
//сответствует строчке 45 исходного файла
export async function addTaskOnServer(task) {
  try {
    spinner.style.display = "block";
    const response = await fetch(`${API_BASE}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: task.id,
        title: task.title,
        completed: task.completed,
        userId: task.userId,
      }),
      // return response.json();
    });
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Ошибка добавления задачи:", error.message);
    alert("Не удалось добавить задачу. Проверьте соединение с интернетом."); //обработка ошибок сети
  } finally {
    spinner.style.display = "none";
  }
}

export async function updateTask(task) {
  try {
    const response = await fetch(`${API_BASE}/todos/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: task.completed }),
    });
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    return await response.json(); // Можно обработать ответ, если нужно
  } catch (error) {
    console.error("Ошибка обновления задачи:", error);
    alert("Не удалось обновить задачу. Проверьте соединение с интернетом.");
  }
}

export async function deleteTask(taskId) {
  try {
    const response = await fetch(`${API_BASE}/todos/${id}`, {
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

export async function loadTasksFromServer(id) {
  spinner.style.display = "block";
  try {
    const response = await fetch(`${API_BASE}/users/1/todos`);
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    // const tasks = data.todos; // массив задач от API
    // console.log(tasks);
    // todoList.innerHTML = ""; // очистка тех задач, которые в браузере находятся прямо сейчас, чтобы были только актуальные данные от сервера
    // for (const task of tasks) {
    //   createTaskElement(task);
    // }
    return data.todos;
  } catch (error) {
    console.error("Ошибка загрузки задач:", error); //если ошибка от сервера
    //обработка ошибок сети
    alert("Не удалось загрузить задачи. Проверьте соединение с интернетом.");
  } finally {
    spinner.style.display = "none"; // скрытие спиннера
  }
}