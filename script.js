const form = document.getElementById("task-form");
const ul = document.getElementById("task-list");

function createTask() {
  const input = document.getElementById("task-input");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("task-input");
  const value = input.value.trim();

  if (value) {
    const ul = document.getElementById("task-list");
    const li = document.createElement("li");
    li.innerHTML = `<div class=""><span class="task-index">${ul.children.length + 1}.</span> <span class="task-text">${value}</span> </div> <div> <span class="completed-btn">✔️</span> <span class="edit-btn">✏️</span> <span class="delete-btn">🗑️</span> </div>`;

    ul.appendChild(li);
    input.value = "";
    updateLocalStorage();
  }
});

function loadTasksFromLocalStorage() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const ul = document.getElementById("task-list");

  tasks.forEach((task) => {

    const li = document.createElement("li");

    if (task.completed === true) li.classList.add("completed");
    else li.classList.remove("completed");

    li.innerHTML = `<div> <span class="task-index">${task.index}.</span> <span class="task-text">${task.task}</span> </div> <div> <span class="completed-btn">✔️</span> <span class="edit-btn">✏️</span> <span class="delete-btn">🗑️</span> </div>`;

    ul.appendChild(li);
  });

  ul.querySelectorAll("li").forEach((li, idx) => {
    li.querySelector(".task-index").textContent = `${idx + 1}.`;
  });
  updateLocalStorage();
}

function updateLocalStorage() {
  const ul = document.getElementById("task-list");
  const tasks = [];

  ul.querySelectorAll("li").forEach((li, index) => {
    const taskText = li.querySelector(".task-text").textContent.trim();
    const isCompleted = li.classList.contains("completed");
    tasks.push({ index: index + 1, task: taskText, completed: isCompleted });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

loadTasksFromLocalStorage();
