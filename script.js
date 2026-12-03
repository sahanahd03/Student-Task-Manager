let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    let taskList = document.getElementById("taskList");
    let searchText = document.getElementById("searchInput").value.toLowerCase();

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        if (!task.name.toLowerCase().includes(searchText)) {
            return;
        }

        let li = document.createElement("li");
        let taskText = document.createElement("span");

        taskText.textContent =
            task.name +
            " | Deadline: " + (task.date || "Not selected") +
            " | Priority: " + (task.priority || "Low");

        // Priority colours
        if (task.priority === "High") {
            taskText.style.color = "red";
        } else if (task.priority === "Medium") {
            taskText.style.color = "orange";
        } else {
            taskText.style.color = "green";
        }

        // Completed task
        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        // Complete button
        let completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        // Edit button
        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function() {
            let newTask = prompt("Update task:", task.name);

            if (newTask !== null && newTask.trim() !== "") {
                tasks[index].name = newTask.trim();
                saveTasks();
                displayTasks();
            }
        };

        // Delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Task statistics
    let completedCount = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pendingCount = tasks.length - completedCount;

    document.getElementById("taskSummary").textContent =
        "Total Tasks: " + tasks.length +
        " | Completed: " + completedCount +
        " | Pending: " + pendingCount;
}

// Add task
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskPriority = document.getElementById("taskPriority");

    let task = taskInput.value;

    if (task.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task.trim(),
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskPriority.value = "Low";
}

// Search tasks
function searchTasks() {
    displayTasks();
}

// Clear search
function clearSearch() {
    document.getElementById("searchInput").value = "";
    displayTasks();
}

// Show saved tasks when page opens
displayTasks();