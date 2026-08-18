# TaskFlow - JavaScript To-Do List

A complete client-side To-Do List project built with HTML, CSS and vanilla JavaScript.

## Features

- Create tasks
- Read/display tasks
- Update task titles
- Delete individual tasks
- Mark tasks completed/active
- All / Active / Completed filters
- Clear completed tasks
- Delete all tasks
- Automatic persistence with `window.localStorage`
- Dynamic DOM creation
- Event delegation for task actions
- Responsive mobile-friendly UI
- No backend or external packages required

## Project structure

```text
todo-project/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to run

### Method 1 - VS Code
1. Extract/open this project folder in VS Code.
2. Open `index.html`.
3. Right-click it and choose **Open with Live Server** if you have the Live Server extension.
4. Alternatively, open `index.html` directly in your browser.

### Method 2 - Browser
Double-click `index.html`. The project works without a server because it is a client-side application.

## How the project meets the assignment

### CRUD
- **Create:** form submission creates a new task.
- **Read:** `render()` creates task elements from the current state.
- **Update:** edit a task and press the pencil button or Enter.
- **Delete:** delete buttons remove individual tasks.

### Local persistence
Tasks are stored using:

```js
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
```

They are restored using:

```js
JSON.parse(localStorage.getItem(STORAGE_KEY));
```

### Filtering
The application supports:
- All
- Active
- Completed

### DOM manipulation and event delegation
Task elements are generated dynamically with `document.createElement()`.
A single click listener on `#taskList` handles toggle, edit and delete actions using `data-action`.

## Suggested demonstration

1. Add three tasks.
2. Complete one task.
3. Switch between All, Active and Completed.
4. Edit a task.
5. Delete a task.
6. Refresh the browser and show that tasks remain.
7. Clear completed tasks.
