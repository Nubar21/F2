import { spinner } from './index.js'

// Базовый URL API
export const API_BASE = "https://dummyjson.com/todos";

export async function addTaskOnServer() {
    spinner.style.display = "block";
    try {
        const response = await fetch(API_BASE + "/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                todo: text,
                completed: false,
                userId: 5, // пример userId (можно по желанию)
            }),
        });
        //обработка ошибок сети
        if (!response.ok) {
            throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Ошибка добавления задачи:", error);
        alert("Не удалось добавить задачу. Проверьте соединение с интернетом."); //обработка ошибок сети
    } finally {
        spinner.style.display = "none";
    }
}
