require("dotenv").config();
const supabase = require("./services/supabase.js");
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const db = require("./database");

app.use(express.json());

const taskRoutes = require("./routes/tasks.routes");

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to FlyRank Backend' });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use("/tasks", taskRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
 
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("✅ Connected to Supabase");
});

