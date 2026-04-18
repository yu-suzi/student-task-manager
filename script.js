let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function getPriority(deadline) {
  let today = new Date();
  let due = new Date(deadline);
  let diff = (due - today) / (1000 * 60 * 60 * 24);

  if (diff <= 2) return "high";
  if (diff <= 5) return "medium";
  return "low";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, index) => {
    let li = document.createElement("li");

    li.className = t.priority + (t.completed ? " completed" : "");

    li.innerHTML = `
      ${t.name} - ${t.deadline} [${t.priority.toUpperCase()}]
      <br>
      <button onclick="toggleComplete(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

function addTask() {
  let name = document.getElementById("taskInput").value;
  let deadline = document.getElementById("deadline").value;

  if (!name || !deadline) return;

  let priority = getPriority(deadline);

  tasks.push({ name, deadline, priority, completed: false });

  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

renderTasks();