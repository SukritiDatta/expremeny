var form = document.getElementById("taskForm");
var input = document.getElementById("taskInput");
var dueDateInput = document.getElementById("dueDate");
var list = document.getElementById("taskList");
var counter = document.getElementById("taskCounter");
var darkModeBtn = document.querySelector(".darkModeBtn");

var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(taskObj => renderTask(taskObj, true));
updateCounter();

form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    var due = dueDateInput.value;
    if (text) {
        var taskObj = { text: text, due: due, completed: false };
        tasks.push(taskObj);
        saveTasks();
        renderTask(taskObj, true);
        input.value = ""; dueDateInput.value = "";
        updateCounter();
    }
});

function renderTask(taskObj, animate = false) {
    var li = document.createElement("li");
    if (animate) li.classList.add("show");

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = taskObj.completed;

    var span = document.createElement("span");
    span.className = "task";
    span.textContent = taskObj.text + (taskObj.due ? " (Due: " + taskObj.due + ")" : "");
    if (taskObj.completed) span.classList.add("completed");

    checkbox.addEventListener("change", function () {
        taskObj.completed = checkbox.checked;
        span.classList.toggle("completed");
        saveTasks();
    });

    // INLINE EDIT
    var editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = function () {
        var inputEdit = document.createElement("input");
        inputEdit.type = "text";
        inputEdit.value = taskObj.text;
        inputEdit.style.flex = "1";

        var dateEdit = document.createElement("input");
        dateEdit.type = "date";
        dateEdit.value = taskObj.due || "";

        var saveBtn = document.createElement("button");
        saveBtn.textContent = "Save";

        li.innerHTML = "";
        li.appendChild(checkbox);
        li.appendChild(inputEdit);
        li.appendChild(dateEdit);
        li.appendChild(saveBtn);

        saveBtn.onclick = function () {
            taskObj.text = inputEdit.value;
            taskObj.due = dateEdit.value;
            span.textContent = taskObj.text + (taskObj.due ? " (Due: " + taskObj.due + ")" : "");
            li.innerHTML = "";
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            saveTasks();
        }
    }

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function () {
        li.classList.add("hide");
        setTimeout(() => {
            li.remove();
            tasks = tasks.filter(t => t !== taskObj);
            saveTasks();
            updateCounter();
        }, 300);
    }

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    counter.textContent = "Tasks: " + tasks.length;
}

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});