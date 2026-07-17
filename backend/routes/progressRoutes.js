const express = require('express');
const router = express.Router();
const { getProgressByGoal } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.get('/active', protect, getProgressByGoal);

module.exports = router;
