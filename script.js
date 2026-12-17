const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";

// إضافة مهمة جديدة
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false
    });

    taskInput.value = "";
    taskInput.focus();

    renderTasks();
});

// عرض المهام
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.classList.add("task");

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            renderTasks();
        });

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // إظهار رسالة القائمة الفارغة
    if (filteredTasks.length === 0) {
        emptyMessage.style.display = "block";

        if (currentFilter === "active") {
            emptyMessage.querySelector("p").textContent =
                "لا توجد مهام نشطة.";
        } else if (currentFilter === "completed") {
            emptyMessage.querySelector("p").textContent =
                "لا توجد مهام مكتملة.";
        } else {
            emptyMessage.querySelector("p").textContent =
                "لا توجد مهام بعد. أضف مهمة من الأعلى!";
        }

    } else {
        emptyMessage.style.display = "none";
    }

    // حساب المهام المتبقية
    taskCount.textContent = tasks.filter(function(task) {
        return !task.completed;
    }).length;
}

// تصفية المهام
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

// حذف المهام المكتملة
clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    renderTasks();
});

renderTasks();