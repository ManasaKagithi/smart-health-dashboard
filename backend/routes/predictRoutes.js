const express = require('express');
const router = express.Router();
const { predictRisk } = require('../utils/mlPredictor');

router.get('/', async (req, res) => {
  const { turbidity, pH } = req.query;
  try {
    const risk = await predictRisk(turbidity, pH);
    res.json({ risk });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

module.exports = router;
