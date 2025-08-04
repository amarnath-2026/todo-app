document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("task-input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskInput = document.getElementById("task-input");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑️";
  delBtn.classList.add("delete-btn");

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (confirm("Delete this task?")) {
      li.remove();
      updateLocalStorage();
    }
  });

  li.appendChild(delBtn);
  document.getElementById("task-list").appendChild(li);

  taskInput.value = "";
  updateLocalStorage();
}

// Save tasks in localStorage
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
  saved.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) li.classList.add("completed");

    li.addEventListener("click", () => {
      li.classList.toggle("completed");
      updateLocalStorage();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (confirm("Delete this task?")) {
        li.remove();
        updateLocalStorage();
      }
    });

    li.appendChild(delBtn);
    document.getElementById("task-list").appendChild(li);
  });
}

loadTasks();
