const express = require('express');
const Activity = require('../models/Activity');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Log activity
router.post('/', auth, async (req, res) => {
  try {
    const { type, data, carbonAmount } = req.body;
    const activity = new Activity({
      user: req.user.id,
      type,
      data,
      carbonAmount
    });
    await activity.save();
    
    // Update user's total carbon
    const user = await User.findById(req.user.id);
    user.totalCarbon = (user.totalCarbon || 0) + carbonAmount;
    
    // Check for achievements
    const achievements = [];
    if (user.totalCarbon < 100 && !user.achievements.includes('Low Carbon Champion')) {
      achievements.push('Low Carbon Champion');
    }
    if (user.totalCarbon < 500 && !user.achievements.includes('Eco Warrior')) {
      achievements.push('Eco Warrior');
    }
    const activityCount = await Activity.countDocuments({ user: req.user.id });
    if (activityCount >= 10 && !user.achievements.includes('First 10 Activities')) {
      achievements.push('First 10 Activities');
    }
    if (activityCount >= 50 && !user.achievements.includes('Dedicated Logger')) {
      achievements.push('Dedicated Logger');
    }
    
    if (achievements.length > 0) {
      user.achievements = [...(user.achievements || []), ...achievements];
    }
    
    await user.save();
    res.status(201).json({ activity, newAchievements: achievements });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// Get user's activities
router.get('/', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id }).sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
