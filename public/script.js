const list = document.getElementById("todoList");
const input = document.getElementById("newTask");
const addBtn = document.getElementById("addBtn");

async function loadTodos() {
  const res = await fetch("/api/todos");
  const todos = await res.json();
  list.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.textContent = todo.text;
    li.className = todo.done ? "done" : "";
    li.onclick = () => toggleTodo(todo.id);
    const del = document.createElement("button");
    del.textContent = "❌";
    del.onclick = e => { e.stopPropagation(); deleteTodo(todo.id); };
    li.appendChild(del);
    list.appendChild(li);
  });
}

async function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  input.value = "";
  loadTodos();
}

async function toggleTodo(id) {
  await fetch(`/api/todos/${id}`, { method: "PUT" });
  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`/api/todos/${id}`, { method: "DELETE" });
  loadTodos();
}

addBtn.onclick = addTodo;
loadTodos();
