const aiService = require('../services/aiService');
const Goal = require('../models/Goal');
const Chat = require('../models/Chat');
const guestStore = require('../config/guestStore');

const getQuestions = async (req, res) => {
  const { topic } = req.body;
  try {
    if (!topic) {
      return res.status(400).json({ success: false, message: 'Topic is required' });
    }
    const questions = await aiService.generateFollowUpQuestions(topic);
    res.json({ success: true, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const chatWithMentor = async (req, res) => {
  const { goalId, message } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    if (req.user.isGuest || goalId === 'goal-migrated' || !goalId) {
      const activeGoalTopic = goalId ? 'Syllabus Topic' : 'Custom learning';
      
      if (!guestStore.chats[goalId]) {
        guestStore.chats[goalId] = [];
      }

      const activeGoal = guestStore.goals.find(g => g._id === goalId || g.id === goalId) || {
        title: activeGoalTopic,
        experience: 'Beginner'
      };

      const aiResponse = await aiService.sendMessageToMentor(
        { title: activeGoal.title, topic: activeGoal.title, level: activeGoal.experience, learningStyle: 'balanced' },
        guestStore.chats[goalId],
        message
      );

      const userMsgTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      guestStore.chats[goalId].push({
        sender: 'user',
        text: message,
        timestamp: userMsgTimestamp
      });

      const aiMsgTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      guestStore.chats[goalId].push({
        sender: 'ai',
        text: aiResponse,
        timestamp: aiMsgTimestamp
      });

      return res.json({
        success: true,
        aiResponse,
        messages: guestStore.chats[goalId]
      });
    }

    const goal = await Goal.findById(goalId);
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Learning Goal not found' });
    }

    let chatDoc = await Chat.findOne({ goalId, userId });
    if (!chatDoc) {
      chatDoc = new Chat({ goalId, userId, messages: [] });
    }

    const aiResponse = await aiService.sendMessageToMentor(
      { title: goal.title, topic: goal.title, level: goal.experience, learningStyle: 'balanced' },
      chatDoc.messages,
      message
    );

    const userMsgTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chatDoc.messages.push({
      sender: 'user',
      text: message,
      timestamp: userMsgTimestamp
    });

    const aiMsgTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chatDoc.messages.push({
      sender: 'ai',
      text: aiResponse,
      timestamp: aiMsgTimestamp
    });

    await chatDoc.save();

    res.json({
      success: true,
      aiResponse,
      messages: chatDoc.messages
    });
  } catch (error) {
    console.error('Chat controller error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getChatHistory = async (req, res) => {
  const { goalId } = req.params;
  const userId = req.user.id || req.user._id;

  try {
    if (req.user.isGuest || goalId === 'goal-migrated' || !goalId || goalId.startsWith('goal-guest')) {
      return res.json({ success: true, messages: guestStore.chats[goalId] || [] });
    }

    const chatDoc = await Chat.findOne({ goalId, userId });
    res.json({
      success: true,
      messages: chatDoc ? chatDoc.messages : []
    });
  } catch (error) {
    console.error('getChatHistory error:', error.message);
    res.status(550).json({ success: false, message: error.message });
  }
};

module.exports = {
  getQuestions,
  chatWithMentor,
  getChatHistory
};
