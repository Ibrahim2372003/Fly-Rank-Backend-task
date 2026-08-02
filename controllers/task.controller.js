const db = require("../database");

// GET /tasks
exports.getAllTasks = async (req, res) => {
  try {
    const { rows } = await db.query(
      "SELECT * FROM tasks ORDER BY id"
    );

    const tasks = rows.map(task => ({
      ...task,
      done: Boolean(task.done),
    }));

    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch tasks",
    });
  }
};

// GET /tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: "Invalid task ID",
      });
    }

    const { rows } = await db.query(
      "SELECT * FROM tasks WHERE id = $1",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        error: "Task not found",
      });
    }

    const task = rows[0];
    task.done = Boolean(task.done);

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch task",
    });
  }
};

// POST /tasks
exports.createTask = async (req, res) => {
  try {
    const tasks = req.body;

    if (!Array.isArray(tasks)) {
      return res.status(400).json({
        error: "Expected an array of tasks",
      });
    }

    if (
      tasks.some(
        task =>
          !task.title ||
          typeof task.title !== "string" ||
          !task.title.trim()
      )
    ) {
      return res.status(400).json({
        error: "All tasks must have a non-empty title",
      });
    }

    const created = [];

    for (const task of tasks) {
      const { rows } = await db.query(
        `
        INSERT INTO tasks(title, done)
        VALUES($1, $2)
        RETURNING *
        `,
        [
          task.title.trim(),
          task.done ?? false,
        ]
      );

      rows[0].done = Boolean(rows[0].done);

      created.push(rows[0]);
    }

    res.status(201).json(created);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create tasks",
    });
  }
};

// PUT /tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, done } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        error: "Invalid task ID",
      });
    }

    const existingResult = await db.query(
      "SELECT * FROM tasks WHERE id = $1",
      [id]
    );

    if (existingResult.rows.length === 0) {
      return res.status(404).json({
        error: "Task not found",
      });
    }

    const existing = existingResult.rows[0];

    if (
      title !== undefined &&
      (typeof title !== "string" || !title.trim())
    ) {
      return res.status(400).json({
        error: "Title must be a non-empty string",
      });
    }

    const { rows } = await db.query(
      `
      UPDATE tasks
      SET title = $1,
          done = $2
      WHERE id = $3
      RETURNING *
      `,
      [
        title ?? existing.title,
        done !== undefined ? done : existing.done,
        id,
      ]
    );

    rows[0].done = Boolean(rows[0].done);

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update task",
    });
  }
};

// DELETE /tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: "Invalid task ID",
      });
    }

    const result = await db.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Task not found",
      });
    }

    res.sendStatus(204);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete task",
    });
  }
};