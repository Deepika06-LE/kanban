let draggedTask = null;

function addTask(columnId) {
  const input = document.getElementById(columnId + "Input");
  const text = input.value.trim();
  if (!text) return;

  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;
  task.textContent = text;

  task.addEventListener("dragstart", () => {
    draggedTask = task;
    setTimeout(() => (task.style.display = "none"), 0);
  });

  task.addEventListener("dragend", () => {
    setTimeout(() => {
      task.style.display = "block";
      draggedTask = null;
    }, 0);
  });

  document.getElementById(columnId).appendChild(task);
  input.value = "";
}

document.querySelectorAll(".column").forEach(column => {
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("drag-over");
  });

  column.addEventListener("drop", () => {
    column.classList.remove("drag-over");
    if (draggedTask) {
      column.appendChild(draggedTask);
    }
  });
});
