//отрисовка и обновление интерфейса
import './styles.css';
export const todoInput = document.getElementById("todo-input");
export const todoForm = document.getElementById("todo-form");
export const todoList = document.getElementById("todo-list");
export const spinner = document.getElementById("spinner");
//Создает DOM-элемент <li> для отображения одной задачи
export function createTaskElement(task) {
  const li = document.createElement("li");
  li.textContent = task.title;
  li.setAttribute("data-id", task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-control";
  checkbox.checked = task.completed;

  // Вставляем чекбокс перед текстом
  li.textContent = "";
  li.appendChild(checkbox);
  li.appendChild(document.createTextNode(" " + task.title));

  if (task.completed) {
    li.classList.add("completed");
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Удалить";
  deleteBtn.className = "btn";
  li.appendChild(deleteBtn);

  return li;
}
//Отрисовывает задачу, добавляя созданный элемент в список
export function renderTask(task) {
  const li = createTaskElement(task);
  todoList.appendChild(li);
}
//Очищает весь список задач
export function clearList() {
  todoList.innerHTML = "";
}