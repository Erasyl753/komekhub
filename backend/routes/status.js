const express = require('express');
const store = require('../store');

const router = express.Router();

const STATUSES = ['new', 'collected', 'on_the_way', 'delivered'];

// PATCH /api/status/:id  { "status": "collected" }
router.patch('/:id', (req, res) => {
  const status = req.body.status;
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${STATUSES.join(', ')}` });
  }

  const items = store.load();
  const item = items.find((i) => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'item not found' });
  }

  item.status = status;
  item.updatedAt = new Date().toISOString();
  store.save(items);
  res.json(item);
});

module.exports = router;