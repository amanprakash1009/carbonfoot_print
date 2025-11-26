const express = require('express');
const router = express.Router();

// Simple rule-based suggestion generator
router.get('/', (req, res) => {
  // You can develop this further based on user data or activity
  const suggestions = [
    'Take public transport or cycle when possible.',
    'Reduce meat consumption.',
    'Use energy-efficient appliances.',
    'Carpool to work or school.',
    'Switch off lights when not needed.'
  ];
  res.json({ suggestions });
});

module.exports = router;
