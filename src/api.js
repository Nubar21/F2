//только запросы к серверу
import { spinner } from "./ui.js";

export const API_BASE = "https://jsonplaceholder.typicode.com";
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
    });
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    handleError(error)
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
    handleError(error)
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
    handleError(error)
  }
}

export async function loadTasksFromServer(id) {
  document.querySelector('.spinner').style.display = 'block';
  try {
    const response = await fetch(`${API_BASE}/users/1/todos`);
    //обработка ошибок сети
    if (!response.ok) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data.todos;
  } catch (error) {
    handleError(error)
  } finally {
    document.querySelector('.spinner').style.display = 'none'; // скрытие спиннера
  }
}
export function handleError(error) {
  console.error("Ошибка загрузки задач:", error.message);
  alert("Не удалось загрузить задачи. Проверьте соединение с интернетом.");
}