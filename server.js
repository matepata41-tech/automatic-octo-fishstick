const express = require('express');
const app = express();
app.use(express.json());

let todos = [{ id: 1, task: "Learn Node.js", done: false }];

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const newTodo = { id: Date.now(), task: req.body.task, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
