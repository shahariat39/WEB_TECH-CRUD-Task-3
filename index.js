import express, { json } from "express";

const app = express();
const port = 3000;

app.use(json());

// Array to store todos
let tasks = [];
let nextId = 1;

//Home Route
app.get("/",(req,res)=>{
    res.send("Welcome to the todo app")
})

// Create a new task
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = {
    id: nextId++,
    title,
    description: description || "",
    status: status || "To Do",
  };

  tasks.push(task);
  res.status(201).json(task);
});

//  Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

//  Get single task by ID
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json(task);
});

//  Update a task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, description, status } = req.body;

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;

  res.json(task);
});

//  Delete a task
app.delete("/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const deleted = tasks.splice(taskIndex, 1);
  res.json(deleted[0]);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
