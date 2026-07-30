const db = require("../database");

// GET /tasks
exports.getAllTasks = (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks").all();

  const result = tasks.map(task => ({
    ...task,
    done: Boolean(task.done),
  }));

  res.json(result);
};

// GET /tasks/:id
exports.getTaskById = (req, res) => {
  const { id } = req.params;

  const task = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(id);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  task.done = Boolean(task.done);

  res.json(task);
};

// POST /tasks// POST /tasks
// POST /tasks
exports.createTask = (req, res) => {
  const tasks = req.body;

  if (!Array.isArray(tasks)) {
    return res.status(400).json({
      error: "Expected an array of tasks",
    });
  }

  const insert = db.prepare(
    "INSERT INTO tasks (title, done) VALUES (?, ?)"
  );

  const created = [];

  for (const task of tasks) {
    const info = insert.run(task.title, Number(task.done ?? false));

    created.push(
      db.prepare("SELECT * FROM tasks WHERE id = ?").get(info.lastInsertRowid)
    );
  }

  created.forEach(task => {
    task.done = Boolean(task.done);
  });

  res.status(201).json(created);
};
//   const info = db
//     .prepare(
//       "INSERT INTO tasks(title, done) VALUES(?, ?)"
//     )
//     .run(title, 0);

//   const task = db
//     .prepare("SELECT * FROM tasks WHERE id = ?")
//     .get(info.lastInsertRowid);

//   task.done = Boolean(task.done);

//   res.status(201).json(task);


// PUT /tasks/:id
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, done } = req.body;

  const existing = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(id);

  if (!existing) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  db.prepare(
    `
    UPDATE tasks
    SET title = ?, done = ?
    WHERE id = ?
  `
  ).run(
    title ?? existing.title,
    done !== undefined ? Number(done) : existing.done,
    id
  );

  const updated = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(id);

  updated.done = Boolean(updated.done);

  res.json(updated);
};

// DELETE /tasks/:id
exports.deleteTask = (req, res) => {
  const { id } = req.params;

  const existing = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(id);

  if (!existing) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);

  res.status(204).send();
};