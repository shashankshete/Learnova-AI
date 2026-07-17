const express = require('express');
const router = express.Router();
const { getQuestions, chatWithMentor, getChatHistory } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/questions', getQuestions);
router.post('/chat', protect, chatWithMentor);
router.get('/chat/:goalId', protect, getChatHistory);

module.exports = router;
