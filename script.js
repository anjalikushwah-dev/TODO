const form = document.getElementById("todoForm");
const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const completedList = document.getElementById("completedList");
const toggleHistory = document.getElementById("toggleHistory");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];
let editIndex = null;

// Render Active Tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${task}</span>
      <div class="actions">
        <button class="edit-btn" onclick="editTask(${index})">Edit</button>
        <button class="complete-btn" onclick="completeTask(${index})">Done</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Completed History with Remove Button
function renderCompleted() {
  completedList.innerHTML = "";

  if (completedTasks.length === 0) {
    //  No completed tasks → hide history button & list
    toggleHistory.style.display = "none";
    completedList.classList.add("hidden");
  } else {
    //  At least one completed task → show history button
    toggleHistory.style.display = "block";

    completedTasks.forEach((task, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <span>${task}</span>
        <button class="delete-btn" onclick="removeHistory(${index})">
          Remove
        </button>
      `;

      completedList.appendChild(li);
    });
  }

  localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
}


// Add / Update Task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (input.value.trim() === "") return;

  if (editIndex !== null) {
    tasks[editIndex] = input.value;
    editIndex = null;
  } else {
    tasks.push(input.value);
  }

  input.value = "";
  renderTasks();
});

// Edit Task
function editTask(index) {
  input.value = tasks[index];
  editIndex = index;
}

// Complete Task
function completeTask(index) {
  completedTasks.push(tasks[index]);
  tasks.splice(index, 1);
  renderTasks();
  renderCompleted();
}

// Delete Active Task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// 🔥 Remove from History
function removeHistory(index) {
  completedTasks.splice(index, 1);
  renderCompleted();
}

toggleHistory.addEventListener("click", () => {
  completedList.classList.toggle("hidden");
});


// Initial Load
renderTasks();
renderCompleted();
