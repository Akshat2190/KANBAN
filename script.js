let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const colums = [todo, progress, done];
let dragElement = null;

function addTask(title, desc, column) {
  const div = document.createElement("div");

  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `;
  column.appendChild(div);

  div.addEventListener("drag", (e) => {
    dragElement = div;
  });

  const deleteButton = div.querySelector("button");
  deleteButton.addEventListener("click", (e) => {
    div.remove();
    updateTaskCount();
  });

  return div;
}

function updateTaskCount() {
  colums.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
    count.innerText = tasks.length;
  });
}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
      addTask(task.title, task.desc, column);
    });

    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");
    count.innerText = tasks.length;
  }
}

const task = document.querySelectorAll(".task");

task.forEach((task) => {
  task.addEventListener("drag", (e) => {
    // console.log("dragging", e);
    dragElement = task;
  });
});

function addDragEventsOnColumn(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    // console.log("dropped", dragElement, column)

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    updateTaskCount();
  });
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

// Modal related logic

const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-task-btn");

toggleModalButton.addEventListener("click", (e) => {
  modal.classList.toggle("active");
});

modalBg.addEventListener("click", (e) => {
  modal.classList.remove("active");
});

addTaskButton.addEventListener("click", (e) => {
  const taskTitle = document.querySelector("#task-title-input").value;
  const taskDesc = document.querySelector("#task-desc-input").value;

  // Validate inputs
  if (!taskTitle.trim() || !taskDesc.trim()) {
    alert("Please fill in both title and description");
    return;
  }

  // Add task to the 'todo' column by default
  addTask(taskTitle, taskDesc, todo);

  // Clear input fields
  document.querySelector("#task-title-input").value = "";
  document.querySelector("#task-desc-input").value = "";

  // Update counts
  updateTaskCount();

  // Close modal
  modal.classList.remove("active");
});

// Modal related logic
