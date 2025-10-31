// app.js
const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/echo', (req, res) => {
  if (!req.body.message) return res.status(400).json({ error: 'message required' });
  res.json({ echo: req.body.message });
});

module.exports = app;
