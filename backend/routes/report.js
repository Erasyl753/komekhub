const express = require('express');
const store = require('../store');

const router = express.Router();

// GET /api/report -> public summary, no login needed
router.get('/', (req, res) => {
  const all = store.load();
  const requests = all.filter((i) => i.type === 'request');
  const offers = all.filter((i) => i.type === 'offer');

  const needed = requests.reduce((sum, i) => sum + i.quantity, 0);
  const delivered = requests
    .filter((i) => i.status === 'delivered')
    .reduce((sum, i) => sum + i.quantity, 0);

  const byStatus = { new: 0, collected: 0, on_the_way: 0, delivered: 0 };
  requests.forEach((i) => { byStatus[i.status] += 1; });

  res.json({
    requests: requests.length,
    offers: offers.length,
    needed,
    delivered,
    missing: needed - delivered,
    byStatus,
  });
});

module.exports = router;