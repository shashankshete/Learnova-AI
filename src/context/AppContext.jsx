import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Configure Axios Defaults
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

// Intercept requests to attach JWT token
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('learnova:token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('learnova:theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      document.body.style.backgroundColor = '#0b0f19';
      localStorage.setItem('learnova:theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = '#fbfbfa';
      localStorage.setItem('learnova:theme', 'light');
    }
  }, [darkMode]);

  // Reactive states
  const [user, setUser] = useState({
    name: 'learner',
    email: 'learner@learnova.ai',
    streak: 0,
    points: 0,
    rank: 'Novice Learner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop'
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGoalSet, setIsGoalSet] = useState(false);
  const [learningGoals, setLearningGoals] = useState([]);
  const [roadmap, setRoadmap] = useState([]);
  const [badges, setBadges] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [weeklyStudyStats, setWeeklyStudyStats] = useState([]);

  const [activeGoal, setActiveGoal] = useState({
    topic: '',
    level: '',
    hoursPerWeek: 0,
    learningStyle: '',
    targetDate: ''
  });

  // Load everything from backend
  const loadUserData = async (token) => {
    if (!token) return false;
    try {
      const profileRes = await axios.get('/auth/profile');
      const backendUser = profileRes.data.user;

      const goalsRes = await axios.get('/roadmap');
      const backendGoals = goalsRes.data.goals || [];

      const normalizedGoals = backendGoals.map(g => ({
        id: g._id,
        title: g.title,
        topic: g.title,
        description: `Syllabus for mastering ${g.title} at a ${g.experience} level.`,
        creationDate: new Date(g.createdAt).toISOString().split('T')[0],
        targetDate: g.targetDate || new Date(new Date(g.createdAt).setDate(new Date(g.createdAt).getDate() + g.duration * 7)).toISOString().split('T')[0],
        level: g.experience,
        hoursPerWeek: g.hoursPerWeek,
        progress: 0,
        status: g.status,
        roadmap: g.roadmap || [],
        chatHistory: [],
        resources: [],
        weeklyProgress: []
      }));

      const activeGoalData = normalizedGoals.find(g => g.status === 'Active');
      if (activeGoalData) {
        const totalSub = activeGoalData.roadmap.reduce((acc, m) => acc + m.subtasks.length, 0);
        const compSub = activeGoalData.roadmap.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
        const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;
        activeGoalData.progress = progressPercent;

        let progressData = { xp: backendUser.xp || 100, streak: backendUser.streak || 1, badges: [] };
        
        try {
          const progressRes = await axios.get('/progress/active');
          if (progressRes.data.success && progressRes.data.progress) {
            progressData = progressRes.data.progress;
          }
        } catch (progressErr) {
          console.warn('Could not load progress document:', progressErr.message);
        }

        setUser({
          id: backendUser.id || backendUser._id,
          name: backendUser.name,
          email: backendUser.email,
          streak: progressData.streak || backendUser.streak || 1,
          points: progressData.xp || backendUser.xp || 100,
          rank: (progressData.xp || backendUser.xp || 100) > 500 ? 'Advanced Learner' : 'Novice Learner',
          avatar: backendUser.avatar
        });

        setActiveGoal({
          id: activeGoalData.id,
          topic: activeGoalData.topic,
          level: activeGoalData.level,
          hoursPerWeek: Number(activeGoalData.hoursPerWeek),
          targetDate: activeGoalData.targetDate,
          learningStyle: 'balanced',
          creationDate: activeGoalData.creationDate,
          status: activeGoalData.status,
          progress: progressPercent
        });

        setRoadmap(activeGoalData.roadmap);
        setBadges(progressData.badges || []);
        setIsGoalSet(true);

        // Fetch chat messages
        try {
          const chatRes = await axios.get(`/ai/chat/${activeGoalData.id}`);
          if (chatRes.data.success && chatRes.data.messages) {
            setChatMessages(chatRes.data.messages);
          }
        } catch (chatErr) {
          console.warn('Could not load chat messages:', chatErr.message);
        }
      } else {
        setUser({
          id: backendUser.id || backendUser._id,
          name: backendUser.name,
          email: backendUser.email,
          streak: backendUser.streak || 1,
          points: backendUser.xp || 100,
          rank: backendUser.xp > 500 ? 'Advanced Learner' : 'Novice Learner',
          avatar: backendUser.avatar
        });
        setIsGoalSet(false);
        setActiveGoal({ topic: '', level: '', hoursPerWeek: 0, learningStyle: '', targetDate: '' });
        setRoadmap([]);
        setBadges([]);
        setChatMessages([]);
      }

      setLearningGoals(normalizedGoals);
      return !!activeGoalData;

    } catch (err) {
      console.error('loadUserData failure:', err.message);
      return false;
    }
  };

  // Auto login on mount
  useEffect(() => {
    const token = localStorage.getItem('learnova:token');
    if (token) {
      setIsLoggedIn(true);
      loadUserData(token);
    }
  }, []);

  const loginUser = async (email, password) => {
    try {
      let res;
      if (email === 'guest-learner@learnova.ai' || email === 'guest') {
        res = await axios.post('/auth/guest');
      } else {
        try {
          res = await axios.post('/auth/login', { email, password });
        } catch (loginErr) {
          if (loginErr.response && loginErr.response.status === 401) {
            // Autoregister sandbox user
            res = await axios.post('/auth/register', {
              name: email.split('@')[0],
              email,
              password
            });
          } else {
            throw loginErr;
          }
        }
      }

      const { token, user: userData } = res.data;
      localStorage.setItem('learnova:token', token);
      setIsLoggedIn(true);
      setUser(userData);
      return await loadUserData(token);
    } catch (error) {
      console.error('Authentication loginUser failure:', error);
      throw error;
    }
  };

  const registerUser = async (name, email, password) => {
    try {
      const res = await axios.post('/auth/register', { name, email, password });
      const { token, user: userData } = res.data;
      localStorage.setItem('learnova:token', token);
      setIsLoggedIn(true);
      setUser(userData);
      return await loadUserData(token);
    } catch (error) {
      console.error('Registration registerUser failure:', error);
      throw error;
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('learnova:token');
    setIsLoggedIn(false);
    setIsGoalSet(false);
    setLearningGoals([]);
    setActiveGoal({ topic: '', level: '', hoursPerWeek: 0, learningStyle: '', targetDate: '' });
    setRoadmap([]);
    setBadges([]);
    setChatMessages([]);
    setUser({
      name: 'learner',
      email: 'learner@learnova.ai',
      streak: 0,
      points: 0,
      rank: 'Novice Learner',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop'
    });
  };

  const saveGoal = async (newGoal) => {
    try {
      const res = await axios.post('/roadmap/generate', {
        topic: newGoal.topic,
        experience: newGoal.level || 'Beginner',
        hoursPerWeek: Number(newGoal.hoursPerWeek) || 15,
        targetDate: newGoal.targetDate,
        learningStyle: newGoal.learningStyle || 'balanced'
      });

      const token = localStorage.getItem('learnova:token');
      await loadUserData(token);
      return res.data;
    } catch (error) {
      console.error('saveGoal failure:', error);
      throw error;
    }
  };

  const switchActiveGoal = async (goalId) => {
    try {
      await axios.post('/roadmap/switch', { goalId });
      const token = localStorage.getItem('learnova:token');
      await loadUserData(token);
    } catch (err) {
      console.error('switchActiveGoal failure:', err);
    }
  };

  const updateGoalStatus = async (goalId, newStatus) => {
    try {
      if (newStatus === 'Active') {
        await switchActiveGoal(goalId);
      } else {
        await axios.post('/roadmap/switch', { goalId, status: newStatus });
        const token = localStorage.getItem('learnova:token');
        await loadUserData(token);
      }
    } catch (err) {
      console.error('updateGoalStatus failure:', err);
    }
  };

  const deleteGoal = async (goalId) => {
    try {
      await axios.delete(`/roadmap/${goalId}`);
      const token = localStorage.getItem('learnova:token');
      await loadUserData(token);
    } catch (err) {
      console.error('deleteGoal failure:', err);
    }
  };

  const toggleSubtask = async (moduleId, subtaskTitle) => {
    // Optimistic UI updates
    let prev = [...roadmap];
    let nextRoadmap = roadmap.map(mod => {
      if (mod.id === moduleId) {
        let updatedSub = mod.subtasks.map(s => {
          if (s.title === subtaskTitle) {
            return {
              ...s,
              completed: !s.completed,
              completedAt: !s.completed ? new Date().toISOString() : null
            };
          }
          return s;
        });
        return {
          ...mod,
          subtasks: updatedSub,
          completed: updatedSub.every(sub => sub.completed)
        };
      }
      return mod;
    });

    setRoadmap(nextRoadmap);

    try {
      const res = await axios.post('/roadmap/toggle-subtask', {
        goalId: activeGoal.id,
        moduleId,
        subtaskTitle
      });

      if (res.data.success && res.data.progress) {
        setUser(u => ({
          ...u,
          points: res.data.progress.xp
        }));
        setBadges(res.data.progress.badges || []);
        if (res.data.roadmap) {
          setRoadmap(res.data.roadmap);
        }
      }
    } catch (err) {
      console.error('toggleSubtask sync failure:', err.message);
      setRoadmap(prev);
    }
  };

  const toggleModuleSelection = async (moduleId) => {
    let prev = [...roadmap];
    let nextRoadmap = roadmap.map(mod => {
      if (mod.id === moduleId) {
        const nextState = !mod.completed;
        const updatedSub = mod.subtasks.map(s => ({
          ...s,
          completed: nextState,
          completedAt: nextState ? new Date().toISOString() : null
        }));
        return {
          ...mod,
          completed: nextState,
          subtasks: updatedSub
        };
      }
      return mod;
    });

    setRoadmap(nextRoadmap);

    try {
      const res = await axios.post('/roadmap/toggle-module', {
        goalId: activeGoal.id,
        moduleId
      });

      if (res.data.success && res.data.progress) {
        setUser(u => ({
          ...u,
          points: res.data.progress.xp
        }));
        setBadges(res.data.progress.badges || []);
        if (res.data.roadmap) {
          setRoadmap(res.data.roadmap);
        }
      }
    } catch (err) {
      console.error('toggleModuleSelection sync failure:', err.message);
      setRoadmap(prev);
    }
  };

  const sendChatMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post('/ai/chat', {
        goalId: activeGoal.id,
        message: text
      });

      if (res.data.success) {
        const aiReply = {
          id: `msg-${Date.now()}-ai`,
          sender: 'ai',
          text: res.data.aiResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => [...prev, aiReply]);

        try {
          const progressRes = await axios.get('/progress/active');
          if (progressRes.data.success && progressRes.data.progress) {
            setUser(u => ({
              ...u,
              points: progressRes.data.progress.xp
            }));
          }
        } catch (pErr) {}
      }
    } catch (error) {
      console.error('sendChatMessage failure:', error);
      const errReply = {
        id: `msg-${Date.now()}-ai`,
        sender: 'ai',
        text: "I couldn't contact my learning mentor server. Let's check our connectivity!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, errReply]);
    }
  };

  const clearChatHistory = async () => {
    setChatMessages([]);
  };

  const updateActiveRoadmap = (newRoadmap) => {
    setRoadmap(newRoadmap);
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      isLoggedIn,
      setIsLoggedIn,
      isGoalSet,
      setIsGoalSet,
      activeGoal,
      saveGoal,
      roadmap,
      setRoadmap,
      badges,
      setBadges,
      chatMessages,
      sendChatMessage,
      clearChatHistory,
      toggleSubtask,
      toggleModuleSelection,
      loginUser,
      registerUser,
      logoutUser,
      weeklyStudyStats,
      setWeeklyStudyStats,
      darkMode,
      setDarkMode,
      learningGoals,
      switchActiveGoal,
      updateGoalStatus,
      deleteGoal,
      updateActiveRoadmap
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
