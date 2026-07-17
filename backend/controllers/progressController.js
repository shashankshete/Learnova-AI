const Progress = require('../models/Progress');
const Goal = require('../models/Goal');
const guestStore = require('../config/guestStore');

const getProgressByGoal = async (req, res) => {
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      return res.json({
        success: true,
        progress: guestStore.progress
      });
    }

    const activeGoal = await Goal.findOne({ userId, status: 'Active' });
    if (!activeGoal) {
      return res.json({
        success: true,
        progress: {
          completedModules: 0,
          completedTasks: 0,
          studyHours: 0,
          xp: 0,
          badges: [],
          streak: 0
        }
      });
    }

    const progress = await Progress.findOne({ goalId: activeGoal._id, userId });
    
    res.json({
      success: true,
      progress: progress || {
        completedModules: 0,
        completedTasks: 0,
        studyHours: 0,
        xp: 0,
        badges: [],
        streak: 1
      }
    });

  } catch (error) {
    console.error('getProgressByGoal error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProgressByGoal
};
