const express = require('express');
const store = require('../store');

const router = express.Router();

const TYPES = ['request', 'offer'];
const URGENCY = ['normal', 'urgent'];

function clean(value, max) {
  return String(value || '').trim().slice(0, max);
}

// GET /api/items?type=request|offer
router.get('/', (req, res) => {
  let items = store.load();
  if (TYPES.includes(req.query.type)) {
    items = items.filter((item) => item.type === req.query.type);
  }
  res.json(items.reverse());
});

// POST /api/items  -> create a request or an offer
router.post('/', (req, res) => {
  const type = req.body.type;
  const title = clean(req.body.title, 100);
  const location = clean(req.body.location, 100);
  const quantity = parseInt(req.body.quantity, 10) || 1;

  if (!TYPES.includes(type)) {
    return res.status(400).json({ error: 'type must be "request" or "offer"' });
  }
  if (!title || !location) {
    return res.status(400).json({ error: 'title and location are required' });
  }

  const items = store.load();
  const item = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    type,
    title,
    location,
    quantity: Math.min(Math.max(quantity, 1), 100000),
    urgency: URGENCY.includes(req.body.urgency) ? req.body.urgency : 'normal',
    note: clean(req.body.note, 300),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  items.push(item);
  store.save(items);
  res.status(201).json(item);
});

module.exports = router;