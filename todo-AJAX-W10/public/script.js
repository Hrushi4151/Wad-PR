// Load tasks
function loadTasks() {
    fetch("/tasks")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("taskList");
            list.innerHTML = "";

            data.forEach(task => {
                const li = document.createElement("li");

                li.innerHTML = `
                    <span onclick="editTask(${task.id}, '${task.text}')">${task.text}</span>
                    <button onclick="deleteTask(${task.id})">❌</button>
                `;

                list.appendChild(li);
            });
        });
}

// Add task
function addTask() {
    const text = document.getElementById("taskInput").value;

    fetch("/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    })
    .then(() => {
        document.getElementById("taskInput").value = "";
        loadTasks();
    });
}

// Delete task
function deleteTask(id) {
    fetch(`/tasks/${id}`, { method: "DELETE" })
        .then(() => loadTasks());
}

// Edit task
function editTask(id, oldText) {
    const newText = prompt("Edit task:", oldText);
    if (newText) {
        fetch(`/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: newText })
        })
        .then(() => loadTasks());
    }
}

// Initial load
loadTasks();