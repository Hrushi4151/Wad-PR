const express = require("express");
const fs = require("fs");
const path = require("path");

const cors = require("cors");

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use(cors());

// 📥 Read tasks
function readTasks() {
    return JSON.parse(fs.readFileSync("tasks.json", "utf-8"));
}

// 💾 Write tasks
function writeTasks(tasks) {
    fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
}

// ---------------- API ----------------

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(readTasks());
});

// Add task
app.post("/tasks", (req, res) => {
    const tasks = readTasks();
    const newTask = {
        id: Date.now(),
        text: req.body.text
    };
    tasks.push(newTask);
    writeTasks(tasks);
    res.json(newTask);
});

// Update task
app.put("/tasks/:id", (req, res) => {
    let tasks = readTasks();
    tasks = tasks.map(t =>
        t.id == req.params.id ? { ...t, text: req.body.text } : t
    );
    writeTasks(tasks);
    res.send("Updated");
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
    let tasks = readTasks();
    tasks = tasks.filter(t => t.id != req.params.id);
    writeTasks(tasks);
    res.send("Deleted");
});

// -------------------------------------

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});