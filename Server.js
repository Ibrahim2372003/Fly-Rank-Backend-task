require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

require("./services/supabase");

const taskRoutes = require("./routes/tasks.routes");
const authRoutes = require("./routes/auth.routes");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to FlyRank Backend",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});
const authMiddleware = require("./middleware/auth.middleware");

app.use("/tasks", authMiddleware, taskRoutes);
app.use("/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("✅ Connected to Supabase");
});