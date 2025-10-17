const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterBtn = document.getElementById("filter-btn");

let todos = [];

// Add new todo
addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Please fill in both fields!");
    return;
  }

  const todo = {
    id: Date.now(),
    task,
    date,
    done: false,
  };

  todos.push(todo);
  renderTodos();
  todoInput.value = "";
  dateInput.value = "";
});

// Render todos
function renderTodos(list = todos) {
  todoList.innerHTML = "";

  if (list.length === 0) {
    todoList.innerHTML =
      '<tr><td colspan="4" class="empty">No task found</td></tr>';
    return;
  }

  list.forEach((todo) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "✅ Done" : "⏳ Pending"}</td>
      <td>
        <button onclick="toggleStatus(${todo.id})">Toggle</button>
        <button class="danger" onclick="deleteTodo(${todo.id})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

// Toggle status
function toggleStatus(id) {
  todos = todos.map((t) =>
    t.id === id ? { ...t, done: !t.done } : t
  );
  renderTodos();
}

// Delete one
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  renderTodos();
}

// Delete all
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    todos = [];
    renderTodos();
  }
});

// Filter by text
filterBtn.addEventListener("click", () => {
  const keyword = prompt("Enter text to filter:").toLowerCase();
  const filtered = todos.filter((t) =>
    t.task.toLowerCase().includes(keyword)
  );
  renderTodos(filtered);
});
