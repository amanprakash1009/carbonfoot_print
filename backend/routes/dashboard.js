const express = require('express');
const Activity = require('../models/Activity');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const activities = await Activity.find({ user: req.user.id }).sort({ date: -1 }).limit(10);
    
    // Calculate trends - last 7 days activity
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    const weekActivities = await Activity.find({ 
      user: req.user.id, 
      date: { $gte: last7Days } 
    });
    
    // Calculate trend data
    const trendData = {
      totalActivities: weekActivities.length,
      averageCarbonPerDay: weekActivities.length > 0 
        ? (weekActivities.reduce((sum, a) => sum + a.carbonAmount, 0) / 7).toFixed(1)
        : 0,
      mostLoggedType: weekActivities.length > 0 
        ? weekActivities.reduce((acc, a) => {
            acc[a.type] = (acc[a.type] || 0) + 1;
            return acc;
          }, {}) 
        : {},
    };
    
    const sortedTypes = Object.entries(trendData.mostLoggedType).sort((a, b) => b[1] - a[1]);
    trendData.topActivityType = sortedTypes.length > 0 ? sortedTypes[0][0] : 'None';
    
    // Calculate weekly total
    trendData.weekTotal = weekActivities.reduce((sum, a) => sum + a.carbonAmount, 0).toFixed(1);
    
    res.json({
      name: user.name,
      email: user.email,
      totalCarbon: user.totalCarbon || 0,
      achievements: user.achievements || [],
      registeredAt: user.registeredAt,
      activities: activities || [],
      trends: trendData,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
