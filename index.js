// index.js
// Simple static‑file server with Express — Ubuntu server, port 80

const express = require('express');
const path = require('path');

const app = express();

// ==== Configuration ====
// Replace this with the path to the folder that contains
// your index.html, CSS, JS, images, etc.
const staticFolder = path.join(__dirname, 'frontend');   // e.g. ./public

// Serve all files in the static folder
app.use(express.static(staticFolder));

// Optional: redirect the root URL to a specific file
app.get('/', (req, res) => {
  res.sendFile(path.join(staticFolder, 'index.html'));
});

// Custom static 404 page
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "frontend", "notfound.html"));
});

// ==== Start server on port 80 ====
const PORT = 80;
app.listen(PORT, () => {
  console.log(`Static site is being served from "${staticFolder}" on http://localhost:${PORT}`);
});
