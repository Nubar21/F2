//модуль будет работать с сервером
import { spinner } from './index.js'

// Базовый URL API
export const API_BASE = "https://dummyjson.com/todos";
//сответствует строчке 45 исходного файла
export async function addTaskOnServer(task) {
    try {
        spinner.style.display = "block";
        const response = await fetch(`${API_BASE}/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: task.id,
                todo: task.todo,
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
        console.error("Ошибка добавления задачи:", error.message);
        alert("Не удалось добавить задачу. Проверьте соединение с интернетом."); //обработка ошибок сети
    } finally {
        spinner.style.display = "none";
    }
}
