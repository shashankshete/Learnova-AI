const aiService = require('../services/aiService');
const Goal = require('../models/Goal');
const Progress = require('../models/Progress');
const User = require('../models/User');
const guestStore = require('../config/guestStore');
/**
 * Handle POST /api/roadmap/generate
 */
const generateRoadmap = async (req, res) => {
  const { topic, experience, hoursPerWeek, targetDate, learningStyle } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (!topic) {
      return res.status(400).json({ success: false, message: 'Learning topic is required' });
    }

    // Call OpenAI Service
    const aiResult = await aiService.generateLearnerProfileAndRoadmap(topic, {
      q_prog: experience || 'none',
      q_hours: String(hoursPerWeek || 15)
    });

    // If guest, immediately return payload bypass DB commit
    if (req.user.isGuest) {
      const generatedGoal = {
        _id: 'goal-guest-' + Date.now(),
        title: topic,
        career: topic,
        duration: aiResult.learnerProfile.estWeeks,
        hoursPerWeek: Number(hoursPerWeek || 15),
        experience: experience || 'Beginner',
        status: 'Active',
        roadmap: aiResult.roadmap,
        projects: aiResult.projects,
        resources: aiResult.resources,
        reasoning: aiResult.reasoning,
        profile: aiResult.learnerProfile,
        createdAt: new Date().toISOString()
      };

      // Set other guest goals to Paused
      guestStore.goals.forEach(g => {
        if (g.status === 'Active') g.status = 'Paused';
      });

      guestStore.goals.push(generatedGoal);

      // Initialize guest progress stats
      guestStore.progress = {
        completedModules: 0,
        completedTasks: 0,
        studyHours: 0,
        xp: 0,
        badges: [
          {
            id: 'badge-goal-setup',
            icon: '🎯',
            name: 'Goal Setter',
            desc: 'Initiated roadmap goals setup calibration specs.'
          }
        ],
        streak: 1
      };

      return res.status(201).json({
        success: true,
        goal: {
          id: generatedGoal._id,
          title: generatedGoal.title,
          career: generatedGoal.career,
          duration: generatedGoal.duration,
          hoursPerWeek: generatedGoal.hoursPerWeek,
          experience: generatedGoal.experience,
          status: generatedGoal.status,
          roadmap: generatedGoal.roadmap,
          projects: generatedGoal.projects,
          resources: generatedGoal.resources,
          reasoning: generatedGoal.reasoning,
          profile: generatedGoal.profile
        }
      });
    }

    // Pause existing goals
    await Goal.updateMany({ userId, status: 'Active' }, { status: 'Paused' });

    // Store new goal schema
    const goal = new Goal({
      userId,
      title: topic,
      career: topic,
      duration: aiResult.learnerProfile.estWeeks,
      hoursPerWeek: Number(hoursPerWeek || 15),
      experience: experience || 'Beginner',
      status: 'Active',
      roadmap: aiResult.roadmap
    });

    await goal.save();

    // Create tracking progress document
    const progress = new Progress({
      goalId: goal._id,
      userId,
      completedModules: 0,
      completedTasks: 0,
      studyHours: 0,
      xp: 0,
      badges: [],
      streak: req.user.streak || 1
    });

    await progress.save();

    res.status(201).json({
      success: true,
      goal: {
        id: goal._id,
        title: goal.title,
        career: goal.career,
        duration: goal.duration,
        hoursPerWeek: goal.hoursPerWeek,
        experience: goal.experience,
        status: goal.status,
        roadmap: goal.roadmap,
        projects: aiResult.projects,
        resources: aiResult.resources,
        reasoning: aiResult.reasoning,
        profile: aiResult.learnerProfile
      }
    });
  } catch (error) {
    console.error('generateRoadmap error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Handle GET /api/roadmap
 */
const getGoals = async (req, res) => {
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      return res.json({ success: true, goals: guestStore.goals });
    }

    const goals = await Goal.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, goals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Handle POST /api/roadmap/switch
 */
const switchGoal = async (req, res) => {
  const { goalId } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      if (!goalId) {
        return res.status(400).json({ success: false, message: 'goalId is required' });
      }
      let found = false;
      guestStore.goals.forEach(g => {
        if (g._id === goalId) {
          g.status = 'Active';
          found = true;
        } else {
          g.status = 'Paused';
        }
      });
      if (!found) {
        return res.status(404).json({ success: false, message: 'Learning goal not found' });
      }
      const activeGoal = guestStore.goals.find(g => g.status === 'Active');
      return res.json({ success: true, goal: activeGoal });
    }

    if (!goalId) {
      return res.status(400).json({ success: false, message: 'goalId is required' });
    }

    // Set other active targets to paused
    await Goal.updateMany({ userId, status: 'Active' }, { status: 'Paused' });

    // Set this specific goal to active
    const goal = await Goal.findOneAndUpdate(
      { _id: goalId, userId },
      { status: 'Active' },
      { new: true }
    );

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Learning goal not found' });
    }

    res.json({ success: true, goal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Handle DELETE /api/roadmap/:goalId
 */
const deleteGoal = async (req, res) => {
  const { goalId } = req.params;
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      guestStore.goals = guestStore.goals.filter(g => g._id !== goalId);
      return res.json({ success: true, message: 'Goal deleted successfully' });
    }

    await Goal.findOneAndDelete({ _id: goalId, userId });
    await Progress.findOneAndDelete({ goalId });

    res.json({ success: true, message: 'Goal deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Handle POST /api/roadmap/toggle-subtask
 * Marks completed subtask and calculates modules milestones in Realtime
 */
const toggleSubtask = async (req, res) => {
  const { goalId, moduleId, subtaskTitle } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      const goal = guestStore.goals.find(g => g._id === goalId || g.id === goalId);
      if (!goal) {
        return res.status(404).json({ success: false, message: 'Goal roadmap not found' });
      }

      let targetModule = null;
      goal.roadmap.forEach(m => {
        if (m.id === moduleId) {
          targetModule = m;
          m.subtasks.forEach(s => {
            if (s.title === subtaskTitle) {
              s.completed = !s.completed;
              s.completedAt = s.completed ? new Date().toISOString() : null;
            }
          });
        }
      });

      if (targetModule) {
        const allDone = targetModule.subtasks.length > 0 && targetModule.subtasks.every(s => s.completed);
        targetModule.completed = allDone;
      }

      let totalSubtasks = 0;
      let completedSubtasksCount = 0;
      let completedModulesCount = 0;

      goal.roadmap.forEach(m => {
        totalSubtasks += m.subtasks.length;
        m.subtasks.forEach(s => {
          if (s.completed) completedSubtasksCount++;
        });
        if (m.completed) completedModulesCount++;
      });

      const totalXP = completedSubtasksCount * 20 + completedModulesCount * 100;
      const studyHoursValue = completedSubtasksCount * 1.5;

      guestStore.progress.completedTasks = completedSubtasksCount;
      guestStore.progress.completedModules = completedModulesCount;
      guestStore.progress.studyHours = studyHoursValue;
      guestStore.progress.xp = totalXP;

      // Badges
      const badgesList = [
        {
          id: 'badge-goal-setup',
          icon: '🎯',
          name: 'Goal Setter',
          desc: 'Initiated roadmap goals setup calibration specs.'
        }
      ];
      if (completedSubtasksCount >= 1) {
        badgesList.push({
          id: 'badge-first-subtask',
          icon: '✨',
          name: 'First Milestone',
          desc: 'Completed your first structured topic subtask checklist.'
        });
      }
      if (completedModulesCount >= 1) {
        badgesList.push({
          id: 'badge-module-champ',
          icon: '🏆',
          name: 'Module Champion',
          desc: 'Mastered a complete syllabus topic module.'
        });
      }
      const overallProgress = totalSubtasks > 0 ? (completedSubtasksCount / totalSubtasks) : 0;
      if (overallProgress >= 0.5) {
        badgesList.push({
          id: 'badge-halfway',
          icon: '🚀',
          name: 'Halfway Mark',
          desc: 'Smashed over 50% of your course syllabus content.'
        });
      }
      guestStore.progress.badges = badgesList;

      return res.json({
        success: true,
        roadmap: goal.roadmap,
        progress: {
          completedTasks: guestStore.progress.completedTasks,
          completedModules: guestStore.progress.completedModules,
          studyHours: guestStore.progress.studyHours,
          xp: guestStore.progress.xp,
          badges: guestStore.progress.badges
        }
      });
    }

    const goal = await Goal.findOne({ _id: goalId, userId });
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal roadmap not found' });
    }

    // Locate the target module and subtask
    let subtaskCompletedState = false;
    let targetModule = null;

    goal.roadmap.forEach(m => {
      if (m.id === moduleId) {
        targetModule = m;
        m.subtasks.forEach(s => {
          if (s.title === subtaskTitle) {
            s.completed = !s.completed;
            s.completedAt = s.completed ? new Date().toISOString() : null;
            subtaskCompletedState = s.completed;
          }
        });
      }
    });

    // Check if the modified module is now fully complete (all subtasks are completed)
    if (targetModule) {
      const allDone = targetModule.subtasks.length > 0 && targetModule.subtasks.every(s => s.completed);
      targetModule.completed = allDone;
    }

    // Save changes
    await goal.save();

    // Recount stats
    let totalSubtasks = 0;
    let completedSubtasksCount = 0;
    let completedModulesCount = 0;

    goal.roadmap.forEach(m => {
      totalSubtasks += m.subtasks.length;
      m.subtasks.forEach(s => {
        if (s.completed) completedSubtasksCount++;
      });
      if (m.completed) {
        completedModulesCount++;
      }
    });

    // Calculate XP
    const subtaskXP = completedSubtasksCount * 20;
    const modulesXP = completedModulesCount * 100;
    const totalXP = subtaskXP + modulesXP;

    // Calculate Study Hours
    const studyHoursValue = completedSubtasksCount * 1.5;

    // Retrieve Progress Doc or create it
    let progress = await Progress.findOne({ goalId });
    if (!progress) {
      progress = new Progress({ goalId, userId });
    }

    progress.completedTasks = completedSubtasksCount;
    progress.completedModules = completedModulesCount;
    progress.studyHours = studyHoursValue;
    progress.xp = totalXP;

    // Badges unlocking logic
    const badgesList = [];
    if (goal.createdAt) {
      badgesList.push({
        id: 'badge-goal-setup',
        icon: '🎯',
        name: 'Goal Setter',
        desc: 'Initiated roadmap goals setup calibration specs.'
      });
    }
    if (completedSubtasksCount >= 1) {
      badgesList.push({
        id: 'badge-first-subtask',
        icon: '✨',
        name: 'First Milestone',
        desc: 'Completed your first structured topic subtask checklist.'
      });
    }
    if (progress.streak >= 1) {
      badgesList.push({
        id: 'badge-streak-pioneer',
        icon: '🔥',
        name: 'Streak Pioneer',
        desc: 'Maintained a active study commitment streak.'
      });
    }
    if (completedModulesCount >= 1) {
      badgesList.push({
        id: 'badge-module-champ',
        icon: '🏆',
        name: 'Module Champion',
        desc: 'Mastered a complete syllabus topic module.'
      });
    }
    const overallProgress = totalSubtasks > 0 ? (completedSubtasksCount / totalSubtasks) : 0;
    if (overallProgress >= 0.5) {
      badgesList.push({
        id: 'badge-halfway',
        icon: '🚀',
        name: 'Halfway Mark',
        desc: 'Smashed over 50% of your course syllabus content.'
      });
    }

    progress.badges = badgesList;
    progress.lastUpdated = new Date();
    await progress.save();

    await User.findByIdAndUpdate(userId, { xp: totalXP });

    res.json({
      success: true,
      roadmap: goal.roadmap,
      progress: {
        completedTasks: progress.completedTasks,
        completedModules: progress.completedModules,
        studyHours: progress.studyHours,
        xp: progress.xp,
        badges: progress.badges
      }
    });

  } catch (error) {
    console.error('toggleSubtask error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

const toggleModuleSelection = async (req, res) => {
  const { goalId, moduleId } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest) {
      const goal = guestStore.goals.find(g => g._id === goalId || g.id === goalId);
      if (!goal) {
        return res.status(404).json({ success: false, message: 'Goal roadmap not found' });
      }

      goal.roadmap.forEach(m => {
        if (m.id === moduleId) {
          const nextState = !m.completed;
          m.completed = nextState;
          m.subtasks.forEach(s => {
            s.completed = nextState;
            s.completedAt = nextState ? (s.completedAt || new Date().toISOString()) : null;
          });
        }
      });

      // Recalculate guest progress
      let totalSubtasks = 0;
      let completedSubtasksCount = 0;
      let completedModulesCount = 0;

      goal.roadmap.forEach(m => {
        totalSubtasks += m.subtasks.length;
        m.subtasks.forEach(s => {
          if (s.completed) completedSubtasksCount++;
        });
        if (m.completed) completedModulesCount++;
      });

      const totalXP = completedSubtasksCount * 20 + completedModulesCount * 100;
      const studyHoursValue = completedSubtasksCount * 1.5;

      guestStore.progress.completedTasks = completedSubtasksCount;
      guestStore.progress.completedModules = completedModulesCount;
      guestStore.progress.studyHours = studyHoursValue;
      guestStore.progress.xp = totalXP;

      // Badges
      const badgesList = [
        {
          id: 'badge-goal-setup',
          icon: '🎯',
          name: 'Goal Setter',
          desc: 'Initiated roadmap goals setup calibration specs.'
        }
      ];
      if (completedSubtasksCount >= 1) {
        badgesList.push({
          id: 'badge-first-subtask',
          icon: '✨',
          name: 'First Milestone',
          desc: 'Completed your first structured topic subtask checklist.'
        });
      }
      if (completedModulesCount >= 1) {
        badgesList.push({
          id: 'badge-module-champ',
          icon: '🏆',
          name: 'Module Champion',
          desc: 'Mastered a complete syllabus topic module.'
        });
      }
      const overallProgress = totalSubtasks > 0 ? (completedSubtasksCount / totalSubtasks) : 0;
      if (overallProgress >= 0.5) {
        badgesList.push({
          id: 'badge-halfway',
          icon: '🚀',
          name: 'Halfway Mark',
          desc: 'Smashed over 50% of your course syllabus content.'
        });
      }
      guestStore.progress.badges = badgesList;

      return res.json({
        success: true,
        roadmap: goal.roadmap,
        progress: {
          completedTasks: guestStore.progress.completedTasks,
          completedModules: guestStore.progress.completedModules,
          studyHours: guestStore.progress.studyHours,
          xp: guestStore.progress.xp,
          badges: guestStore.progress.badges
        }
      });
    }

    const goal = await Goal.findOne({ _id: goalId, userId });
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal roadmap not found' });
    }

    let targetModule = null;
    goal.roadmap.forEach(m => {
      if (m.id === moduleId) {
        targetModule = m;
        const nextState = !m.completed;
        m.completed = nextState;
        m.subtasks.forEach(s => {
          s.completed = nextState;
          s.completedAt = nextState ? (s.completedAt || new Date().toISOString()) : null;
        });
      }
    });

    await goal.save();

    let totalSubtasks = 0;
    let completedSubtasksCount = 0;
    let completedModulesCount = 0;

    goal.roadmap.forEach(m => {
      totalSubtasks += m.subtasks.length;
      m.subtasks.forEach(s => {
        if (s.completed) completedSubtasksCount++;
      });
      if (m.completed) {
        completedModulesCount++;
      }
    });

    const subtaskXP = completedSubtasksCount * 20;
    const modulesXP = completedModulesCount * 100;
    const totalXP = subtaskXP + modulesXP;
    const studyHoursValue = completedSubtasksCount * 1.5;

    let progress = await Progress.findOne({ goalId });
    if (!progress) {
      progress = new Progress({ goalId, userId });
    }

    progress.completedTasks = completedSubtasksCount;
    progress.completedModules = completedModulesCount;
    progress.studyHours = studyHoursValue;
    progress.xp = totalXP;

    const badgesList = [];
    if (goal.createdAt) {
      badgesList.push({
        id: 'badge-goal-setup',
        icon: '🎯',
        name: 'Goal Setter',
        desc: 'Initiated roadmap goals setup calibration specs.'
      });
    }
    if (completedSubtasksCount >= 1) {
      badgesList.push({
        id: 'badge-first-subtask',
        icon: '✨',
        name: 'First Milestone',
        desc: 'Completed your first structured topic subtask checklist.'
      });
    }
    if (progress.streak >= 1) {
      badgesList.push({
        id: 'badge-streak-pioneer',
        icon: '🔥',
        name: 'Streak Pioneer',
        desc: 'Maintained a active study commitment streak.'
      });
    }
    if (completedModulesCount >= 1) {
      badgesList.push({
        id: 'badge-module-champ',
        icon: '🏆',
        name: 'Module Champion',
        desc: 'Mastered a complete syllabus topic module.'
      });
    }
    const overallProgress = totalSubtasks > 0 ? (completedSubtasksCount / totalSubtasks) : 0;
    if (overallProgress >= 0.5) {
      badgesList.push({
        id: 'badge-halfway',
        icon: '🚀',
        name: 'Halfway Mark',
        desc: 'Smashed over 50% of your course syllabus content.'
      });
    }

    progress.badges = badgesList;
    progress.lastUpdated = new Date();
    await progress.save();

    await User.findByIdAndUpdate(userId, { xp: totalXP });

    res.json({
      success: true,
      roadmap: goal.roadmap,
      progress: {
        completedTasks: progress.completedTasks,
        completedModules: progress.completedModules,
        studyHours: progress.studyHours,
        xp: progress.xp,
        badges: progress.badges
      }
    });

  } catch (error) {
    console.error('toggleModuleSelection error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  generateRoadmap,
  getGoals,
  switchGoal,
  deleteGoal,
  toggleSubtask,
  toggleModuleSelection
};
