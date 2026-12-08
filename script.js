const form = document.getElementById("task-form");
const ul = document.getElementById("task-list");


form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("task-input");
  const value = input.value.trim();

  if (value) {
    const ul = document.getElementById("task-list");
    const li = document.createElement("li");
    li.classList.add("glass-morphism-effect");
    const div1 = document.createElement("div")
    const div2 = document.createElement("div")
    const span1 = document.createElement("span")
    const span2 = document.createElement("span")
    const span3 = document.createElement("span")
    span3.classList.add("completed-btn")
    span3.textContent = "✔️"
    const span4 = document.createElement("span")
    span4.classList.add("edit-btn")
    span4.textContent = "✏️"
    const span5 = document.createElement("span")
    span5.classList.add("delete-btn")
    span5.textContent ="🗑️"
    span1.classList.add("task-index")
    span1.textContent = `${ul.children.length + 1}.`
    span2.classList.add("task-text")
    span2.textContent= value

    div1.append(span1,span2)
    div2.append(span3,span4,span5)
    li.append(div1,div2)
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
    li.classList.add("glass-morphism-effect")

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
