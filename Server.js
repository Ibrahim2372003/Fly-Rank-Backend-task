const express = require('express');

const app = express();
const PORT = 3000;
const db = require("./database");
// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to FlyRank Backend' });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
