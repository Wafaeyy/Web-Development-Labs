
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filterButtons = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");
const clearAllBtn = document.getElementById("clear-all");

let todos = [
    { id: 1, text: "See Lecture", completed: false },
    { id: 2, text: "Solve assignment", completed: false }
];

let currentFilter = "all";
let nextId = 3;

// Display tasks according to the selected filter
function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;
            renderTodos();
        });

        // Task text
        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;

        // Double-click to edit
        span.addEventListener("dblclick", () => {
            editTodo(todo, li);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.type = "button";
        deleteBtn.textContent = "▤";
        deleteBtn.title = "Delete task";

        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(item => item.id !== todo.id);
            renderTodos();
        });

        li.append(checkbox, span, deleteBtn);
        todoList.appendChild(li);
    });

    // Update remaining task count
    const remaining = todos.filter(todo => !todo.completed).length;

    itemsLeft.textContent =
        `${remaining} item${remaining !== 1 ? "s" : ""} left`;
}

// Edit a task
function editTodo(todo, li) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "edit-input";
    input.value = todo.text;

    const originalText = todo.text;
    const span = li.querySelector(".todo-text");

    span.replaceWith(input);
    input.focus();
    input.select();

    let editing = true;

    function saveEdit() {
        if (!editing) return;
        editing = false;

        const newText = input.value.trim();

        if (newText) {
            todo.text = newText;
        } else {
            todo.text = originalText;
        }

        renderTodos();
    }

    function cancelEdit() {
        if (!editing) return;
        editing = false;
        todo.text = originalText;
        renderTodos();
    }

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            saveEdit();
        }

        if (event.key === "Escape") {
            cancelEdit();
        }
    });

    input.addEventListener("blur", saveEdit);
}

// Add a new task
todoForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        todoInput.focus();
        return;
    }

    todos.push({
        id: nextId++,
        text: text,
        completed: false
    });

    todoInput.value = "";
    currentFilter = "all";

    updateActiveFilter();
    renderTodos();
    todoInput.focus();
});

// Change filter
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        updateActiveFilter();
        renderTodos();
    });
});

// Highlight the selected filter
function updateActiveFilter() {
    filterButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );
    });
}

// Remove completed tasks
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});

// Remove all tasks
clearAllBtn.addEventListener("click", () => {
    todos = [];
    renderTodos();
});

// Initial display
renderTodos();
