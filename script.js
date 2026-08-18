const STORAGE_KEY = "taskflow_todos_v1";

let tasks = loadTasks();
let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const taskCounter = document.getElementById("taskCounter");
const remainingText = document.getElementById("remainingText");
const message = document.getElementById("message");
const filters = document.getElementById("filters");
const clearCompleted = document.getElementById("clearCompleted");
const clearAll = document.getElementById("clearAll");

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not load tasks:", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function addTask(title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return;

  tasks.unshift({
    id: createId(),
    title: cleanTitle,
    completed: false,
    createdAt: new Date().toISOString()
  });

  saveTasks();
  render();
  showMessage("Task added successfully.");
}

function updateTask(id, title) {
  const cleanTitle = title.trim();
  const task = tasks.find(item => item.id === id);

  if (!task || !cleanTitle) return;

  task.title = cleanTitle;
  saveTasks();
  render();
  showMessage("Task updated.");
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  render();
  showMessage("Task deleted.");
}

function toggleTask(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  render();
}

function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter(task => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter(task => task.completed);
  }

  return tasks;
}

function render() {
  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = "";

  visibleTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.dataset.id = task.id;

    const check = document.createElement("button");
    check.className = "check";
    check.type = "button";
    check.dataset.action = "toggle";
    check.setAttribute("aria-label", task.completed ? "Mark active" : "Mark completed");

    const input = document.createElement("input");
    input.className = "task-text";
    input.value = task.title;
    input.maxLength = 120;
    input.setAttribute("aria-label", "Task title");

    const actions = document.createElement("div");
    actions.className = "actions";

    const edit = document.createElement("button");
    edit.className = "icon-btn";
    edit.type = "button";
    edit.dataset.action = "edit";
    edit.textContent = "✎";
    edit.title = "Save edit";

    const del = document.createElement("button");
    del.className = "icon-btn delete";
    del.type = "button";
    del.dataset.action = "delete";
    del.textContent = "×";
    del.title = "Delete task";

    actions.append(edit, del);
    li.append(check, input, actions);
    taskList.appendChild(li);
  });

  emptyState.hidden = visibleTasks.length !== 0;

  const remaining = tasks.filter(task => !task.completed).length;
  taskCounter.textContent = remaining;
  remainingText.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} remaining`;

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

function showMessage(text) {
  message.textContent = text;
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => {
    message.textContent = "";
  }, 1800);
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

filters.addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;

  currentFilter = button.dataset.filter;
  render();
});

taskList.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const item = button.closest(".task-item");
  const id = item.dataset.id;
  const action = button.dataset.action;

  if (action === "toggle") {
    toggleTask(id);
  }

  if (action === "delete") {
    deleteTask(id);
  }

  if (action === "edit") {
    const input = item.querySelector(".task-text");
    updateTask(id, input.value);
  }
});

taskList.addEventListener("keydown", event => {
  if (event.key !== "Enter") return;
  if (!event.target.classList.contains("task-text")) return;

  const item = event.target.closest(".task-item");
  updateTask(item.dataset.id, event.target.value);
});

clearCompleted.addEventListener("click", () => {
  const completedCount = tasks.filter(task => task.completed).length;
  if (!completedCount) {
    showMessage("There are no completed tasks.");
    return;
  }

  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  render();
  showMessage("Completed tasks cleared.");
});

clearAll.addEventListener("click", () => {
  if (!tasks.length) {
    showMessage("There are no tasks to delete.");
    return;
  }

  const confirmed = confirm("Delete all tasks? This cannot be undone.");
  if (!confirmed) return;

  tasks = [];
  saveTasks();
  render();
  showMessage("All tasks deleted.");
});

render();
