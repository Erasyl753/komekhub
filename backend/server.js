const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API routes are added here
app.use('/api/items', require('./routes/items'));
app.use('/api/status', require('./routes/status'));
app.use('/api/report', require('./routes/report'));
app.listen(PORT, () => {
  console.log(`KomekHub is running on http://localhost:${PORT}`);
});