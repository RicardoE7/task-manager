let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const taskCategoryInput = document.getElementById("taskCategory");
const taskDeadlineInput = document.getElementById("taskDeadline");
const taskStatusInput = document.getElementById("taskStatus");

const statusFilter = document.getElementById("statusFilter");
const categoryFilter = document.getElementById("categoryFilter");
const clearFiltersButton = document.getElementById("clearFiltersButton");

const taskTableBody = document.getElementById("taskTableBody");
const taskCount = document.getElementById("taskCount");
const emptyState = document.getElementById("emptyState");
const formMessage = document.getElementById("formMessage");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function checkOverdueTasks() {
  const today = getTodayDate();
  let tasksChanged = false;

  tasks.forEach(function (task) {
    if (task.status !== "Completed" && task.deadline < today) {
      if (task.status !== "Overdue") {
        task.status = "Overdue";
        tasksChanged = true;
      }
    } else if (
      task.status === "Overdue" &&
      task.deadline >= today
    ) {
      task.status = "In Progress";
      tasksChanged = true;
    }
  });

  if (tasksChanged) {
    saveTasks();
  }
}

function addTask(name, category, deadline, status) {
  const newTask = {
    id: Date.now(),
    name: name,
    category: category,
    deadline: deadline,
    status: status
  };

  tasks.push(newTask);

  checkOverdueTasks();
  saveTasks();
  updateCategoryFilter();
  displayTasks();
}

function updateTaskStatus(taskId, newStatus) {
  const task = tasks.find(function (currentTask) {
    return currentTask.id === taskId;
  });

  if (!task) {
    return;
  }

  task.status = newStatus;

  checkOverdueTasks();
  saveTasks();
  displayTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  saveTasks();
  updateCategoryFilter();
  displayTasks();
}

function filterTasks() {
  const selectedStatus = statusFilter.value;
  const selectedCategory = categoryFilter.value;

  return tasks.filter(function (task) {
    const matchesStatus =
      selectedStatus === "All" ||
      task.status === selectedStatus;

    const matchesCategory =
      selectedCategory === "All" ||
      task.category === selectedCategory;

    return matchesStatus && matchesCategory;
  });
}

function formatDeadline(deadline) {
  const date = new Date(`${deadline}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getStatusClass(status) {
  if (status === "Completed") {
    return "status-completed";
  }

  if (status === "Overdue") {
    return "status-overdue";
  }

  return "status-in-progress";
}

function displayTasks() {
  checkOverdueTasks();

  const filteredTasks = filterTasks();

  taskTableBody.innerHTML = "";

  taskCount.textContent =
    `${filteredTasks.length} ${filteredTasks.length === 1 ? "task" : "tasks"}`;

  if (filteredTasks.length === 0) {
    emptyState.classList.add("show");
    return;
  }

  emptyState.classList.remove("show");

  filteredTasks.forEach(function (task) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = task.name;
    nameCell.classList.add("task-name");

    const categoryCell = document.createElement("td");
    const categoryBadge = document.createElement("span");
    categoryBadge.textContent = task.category;
    categoryBadge.classList.add("category-badge");
    categoryCell.appendChild(categoryBadge);

    const deadlineCell = document.createElement("td");
    deadlineCell.textContent = formatDeadline(task.deadline);

    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.textContent = task.status;
    statusBadge.classList.add(
      "status-badge",
      getStatusClass(task.status)
    );
    statusCell.appendChild(statusBadge);

    const updateCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    statusSelect.classList.add("status-select");

    const inProgressOption = document.createElement("option");
    inProgressOption.value = "In Progress";
    inProgressOption.textContent = "In Progress";

    const completedOption = document.createElement("option");
    completedOption.value = "Completed";
    completedOption.textContent = "Completed";

    statusSelect.appendChild(inProgressOption);
    statusSelect.appendChild(completedOption);

    if (task.status === "Overdue") {
      const overdueOption = document.createElement("option");
      overdueOption.value = "Overdue";
      overdueOption.textContent = "Overdue";
      statusSelect.appendChild(overdueOption);
    }

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", function () {
      updateTaskStatus(task.id, statusSelect.value);
    });

    updateCell.appendChild(statusSelect);

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    actionCell.appendChild(deleteButton);

    row.appendChild(nameCell);
    row.appendChild(categoryCell);
    row.appendChild(deadlineCell);
    row.appendChild(statusCell);
    row.appendChild(updateCell);
    row.appendChild(actionCell);

    taskTableBody.appendChild(row);
  });
}

function updateCategoryFilter() {
  const currentlySelectedCategory = categoryFilter.value;

  const categories = [];

  tasks.forEach(function (task) {
    if (!categories.includes(task.category)) {
      categories.push(task.category);
    }
  });

  categories.sort();

  categoryFilter.innerHTML =
    '<option value="All">All Categories</option>';

  categories.forEach(function (category) {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
  });

  if (categories.includes(currentlySelectedCategory)) {
    categoryFilter.value = currentlySelectedCategory;
  }
}

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;

  setTimeout(function () {
    formMessage.textContent = "";
    formMessage.className = "form-message";
  }, 2500);
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskName = taskNameInput.value.trim();
  const taskCategory = taskCategoryInput.value.trim();
  const taskDeadline = taskDeadlineInput.value;
  const taskStatus = taskStatusInput.value;

  if (!taskName || !taskCategory || !taskDeadline) {
    showMessage("Please complete every field.", "error");
    return;
  }

  addTask(
    taskName,
    taskCategory,
    taskDeadline,
    taskStatus
  );

  taskForm.reset();
  taskStatusInput.value = "In Progress";
  taskNameInput.focus();

  showMessage("Task added successfully.", "success");
});

statusFilter.addEventListener("change", displayTasks);

clearFiltersButton.addEventListener("click", function () {
  statusFilter.value = "All";
  categoryFilter.value = "All";

  displayTasks();
});

taskDeadlineInput.min = getTodayDate();

checkOverdueTasks();
updateCategoryFilter();
displayTasks();