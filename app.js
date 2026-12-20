
let tasks = [];

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const clearCompleted = document.getElementById("clearCompleted");

let currentFilter = "all";

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function load() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        tasks = Array.isArray(saved) ? saved : [];
    } catch {
        tasks = [];
    }

    render();
}

// Display tasks
function render() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.dataset.action = "toggle";
        checkbox.dataset.id = task.id;

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        li.append(checkbox, span, deleteButton);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(task => !task.done).length;

    counter.textContent = remaining + " tasks remaining";
}

// Add new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now() + Math.random(),
        text: text,
        done: false
    });

    taskInput.value = "";

    save();
    render();
});

// Complete or delete tasks
taskList.addEventListener("click", function(event) {
    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);

    if (!action) return;

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        const task = tasks.find(task => task.id === id);

        if (task) {
            task.done = event.target.checked;
        }
    }

    save();
    render();
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function(event) {
    const filter = event.target.dataset.filter;

    if (!filter) return;

    currentFilter = filter;
    render();
});

// Clear completed tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.done);

    save();
    render();
});

// Start application
load();
