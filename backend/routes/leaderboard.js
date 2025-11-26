const express = require('express');
const User = require('../models/User');
const Activity = require('../models/Activity');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const topUsers = await User.find()
      .sort({ totalCarbon: 1 })
      .select('name totalCarbon achievements');
    
    // Add activity count to each user
    const usersWithStats = await Promise.all(
      topUsers.map(async (user) => {
        const activityCount = await Activity.countDocuments({ user: user._id });
        return {
          ...user.toObject(),
          activityCount
        };
      })
    );
    
    res.json(usersWithStats.slice(0, 10));
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
