const express = require('express');
const router = express.Router();
const { generateRoadmap, getGoals, switchGoal, deleteGoal, toggleSubtask, toggleModuleSelection } = require('../controllers/roadmapController');
const { protect } = require('../middleware/authMiddleware');

router.post('/generate', protect, generateRoadmap);
router.get('/', protect, getGoals);
router.post('/switch', protect, switchGoal);
router.delete('/:goalId', protect, deleteGoal);
router.post('/toggle-subtask', protect, toggleSubtask);
router.post('/toggle-module', protect, toggleModuleSelection);

module.exports = router;
