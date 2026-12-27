"use strict";

const STORAGE_KEY = "tp-web-todo-tasks";
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const remainingCount = document.querySelector("#remaining-count");
const emptyMessage = document.querySelector("#empty-message");
const taskMessage = document.querySelector("#task-message");
const filterButtons = document.querySelectorAll(".filter");
const clearCompletedButton = document.querySelector("#clear-completed");

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateCounter() {
  const remaining = tasks.filter(function (task) { return !task.completed; }).length;
  remainingCount.textContent = remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
}

function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = "task-item" + (task.completed ? " completed" : "");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Marquer la tâche comme terminée");
    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    label.append(checkbox, text);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Modifier";
    editButton.addEventListener("click", function () {
      const newText = prompt("Modifier la tâche :", task.text);
      if (newText === null) return;
      if (newText.trim() === "") {
        taskMessage.textContent = "Une tâche ne peut pas être vide.";
        return;
      }
      task.text = newText.trim();
      saveTasks();
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Supprimer";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (element) { return element.id !== task.id; });
      saveTasks();
      renderTasks();
    });

    actions.append(editButton, deleteButton);
    item.append(label, actions);
    taskList.appendChild(item);
  });

  emptyMessage.hidden = visibleTasks.length !== 0;
  updateCounter();
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === "") {
    taskMessage.textContent = "Veuillez saisir une tâche avant de l'ajouter.";
    return;
  }
  tasks.push({ id: Date.now(), text: text, completed: false });
  taskInput.value = "";
  taskMessage.textContent = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(function (item) { item.classList.toggle("active", item === button); });
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", function () {
  tasks = tasks.filter(function (task) { return !task.completed; });
  saveTasks();
  renderTasks();
});

renderTasks();
