import React, { createContext, useContext, useState, useEffect } from 'react';
import { aiService } from '../services/aiService';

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
      document.body.style.backgroundColor = '#0b0f19'; // Linear slate 950
      localStorage.setItem('learnova:theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = '#fbfbfa'; // Notion light
      localStorage.setItem('learnova:theme', 'light');
    }
  }, [darkMode]);

  // User state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('learnova:user');
    return saved ? JSON.parse(saved) : {
      name: 'Shashank',
      email: 'shashank@example.com',
      streak: 0,
      points: 0,
      rank: 'Novice Learner',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop'
    };
  });

  useEffect(() => {
    localStorage.setItem('learnova:user', JSON.stringify(user));
  }, [user]);

  // Auth states
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('learnova:isLoggedIn');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('learnova:isLoggedIn', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  const [isGoalSet, setIsGoalSet] = useState(() => {
    const saved = localStorage.getItem('learnova:isGoalSet');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('learnova:isGoalSet', JSON.stringify(isGoalSet));
  }, [isGoalSet]);

  // Active Goal state
  const [activeGoal, setActiveGoal] = useState(() => {
    const saved = localStorage.getItem('learnova:activeGoal');
    return saved ? JSON.parse(saved) : {
      topic: '',
      level: '',
      hoursPerWeek: 0,
      learningStyle: '',
      targetDate: ''
    };
  });

  useEffect(() => {
    localStorage.setItem('learnova:activeGoal', JSON.stringify(activeGoal));
  }, [activeGoal]);

  // Roadmap state
  const [roadmap, setRoadmap] = useState(() => {
    const saved = localStorage.getItem('learnova:roadmap');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('learnova:roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

  // Badges state
  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('learnova:badges');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('learnova:badges', JSON.stringify(badges));
  }, [badges]);

  // Chat message state
  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('learnova:chatMessages');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('learnova:chatMessages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  // Learning Goals List State
  const [learningGoals, setLearningGoals] = useState(() => {
    const saved = localStorage.getItem('learnova:learningGoals');
    if (saved) return JSON.parse(saved);

    // Migration fallback for existing active goal
    const oldActiveGoal = localStorage.getItem('learnova:activeGoal');
    const oldRoadmap = localStorage.getItem('learnova:roadmap');
    const oldChatHistory = localStorage.getItem('learnova:chatMessages');
    if (oldActiveGoal) {
      try {
        const goalObj = JSON.parse(oldActiveGoal);
        if (goalObj.topic) {
          const rm = oldRoadmap ? JSON.parse(oldRoadmap) : [];
          const ch = oldChatHistory ? JSON.parse(oldChatHistory) : [];
          const totalSub = rm.reduce((acc, m) => acc + m.subtasks.length, 0);
          const compSub = rm.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
          const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;

          return [{
            id: goalObj.id || 'goal-migrated',
            title: goalObj.topic,
            topic: goalObj.topic,
            description: `Syllabus for mastering ${goalObj.topic} at a ${goalObj.level} level.`,
            creationDate: new Date().toISOString().split('T')[0],
            targetDate: goalObj.targetDate,
            level: goalObj.level || 'Beginner',
            hoursPerWeek: goalObj.hoursPerWeek || 15,
            progress: progressPercent,
            status: 'Active',
            roadmap: rm,
            chatHistory: ch,
            resources: [],
            weeklyProgress: []
          }];
        }
      } catch (e) {
        console.error("Migration failed:", e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('learnova:learningGoals', JSON.stringify(learningGoals));
  }, [learningGoals]);

  // Weekly analytics
  const [weeklyStudyStats, setWeeklyStudyStats] = useState(() => {
    const saved = localStorage.getItem('learnova:weeklyStudyStats');
    return saved ? JSON.parse(saved) : [
      { day: 'Mon', hours: 1.5, completedTasks: 2 },
      { day: 'Tue', hours: 2.0, completedTasks: 3 },
      { day: 'Wed', hours: 1.2, completedTasks: 1 },
      { day: 'Thu', hours: 1.8, completedTasks: 4 },
      { day: 'Fri', hours: 2.5, completedTasks: 5 },
      { day: 'Sat', hours: 0.5, completedTasks: 0 },
      { day: 'Sun', hours: 0, completedTasks: 0 }
    ];
  });

  useEffect(() => {
    localStorage.setItem('learnova:weeklyStudyStats', JSON.stringify(weeklyStudyStats));
  }, [weeklyStudyStats]);

  // Helper method to sync helper states to the current Active goal
  const syncActiveGoalWithList = (activeGoalId, list) => {
    const active = list.find(g => (activeGoalId ? g.id === activeGoalId : true) && g.status === 'Active');
    if (active) {
      setActiveGoal({
        id: active.id,
        topic: active.topic,
        level: active.level,
        hoursPerWeek: Number(active.hoursPerWeek),
        targetDate: active.targetDate,
        learningStyle: active.learningStyle || 'balanced',
        creationDate: active.creationDate,
        status: active.status,
        progress: active.progress || 0
      });
      setRoadmap(active.roadmap || []);
      setChatMessages(active.chatHistory || []);
      setIsGoalSet(true);
    } else {
      const firstActive = list.find(g => g.status === 'Active');
      if (firstActive) {
        setActiveGoal({
          id: firstActive.id,
          topic: firstActive.topic,
          level: firstActive.level,
          hoursPerWeek: Number(firstActive.hoursPerWeek),
          targetDate: firstActive.targetDate,
          learningStyle: firstActive.learningStyle || 'balanced',
          creationDate: firstActive.creationDate,
          status: firstActive.status,
          progress: firstActive.progress || 0
        });
        setRoadmap(firstActive.roadmap || []);
        setChatMessages(firstActive.chatHistory || []);
        setIsGoalSet(true);
      } else {
        setActiveGoal({
          topic: '',
          level: '',
          hoursPerWeek: 0,
          learningStyle: '',
          targetDate: ''
        });
        setRoadmap([]);
        setChatMessages([]);
        setIsGoalSet(false);
      }
    }
  };

  // Log new goal and generate customized Roadmap template
  const saveGoal = (newGoal, customCreatedRoadmap = null) => {
    const goalId = `goal-${Date.now()}`;
    
    // Pause other active goals
    const pausedGoals = learningGoals.map(g => 
      g.status === 'Active' ? { ...g, status: 'Paused' } : g
    );

    let initialRoadmap = customCreatedRoadmap || [];
    const totalSub = initialRoadmap.reduce((acc, m) => acc + m.subtasks.length, 0);
    const compSub = initialRoadmap.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
    const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;

    const newGoalObject = {
      id: goalId,
      title: newGoal.topic,
      topic: newGoal.topic,
      description: `Syllabus for mastering ${newGoal.topic} at a ${newGoal.level} level.`,
      creationDate: new Date().toISOString().split('T')[0],
      targetDate: newGoal.targetDate || new Date(Date.now() + 1000 * 60 * 60 * 24 * 30 * 6).toISOString().split('T')[0],
      level: newGoal.level || 'Beginner',
      hoursPerWeek: Number(newGoal.hoursPerWeek) || 15,
      progress: progressPercent,
      status: 'Active',
      roadmap: initialRoadmap,
      chatHistory: [],
      resources: [],
      weeklyProgress: []
    };

    const updatedGoals = [...pausedGoals, newGoalObject];
    setLearningGoals(updatedGoals);
    
    setActiveGoal({
      id: newGoalObject.id,
      topic: newGoalObject.topic,
      level: newGoalObject.level,
      hoursPerWeek: newGoalObject.hoursPerWeek,
      targetDate: newGoalObject.targetDate,
      learningStyle: newGoal.learningStyle || 'balanced',
      creationDate: newGoalObject.creationDate,
      status: newGoalObject.status,
      progress: newGoalObject.progress
    });
    setRoadmap(initialRoadmap);
    setChatMessages([]);
    setIsGoalSet(true);

    setUser(prev => ({
      ...prev,
      points: prev.points + 50
    }));
  };

  const switchActiveGoal = (goalId) => {
    const updated = learningGoals.map(g => {
      if (g.id === goalId) {
        return { ...g, status: 'Active' };
      } else if (g.status === 'Active') {
        return { ...g, status: 'Paused' };
      }
      return g;
    });
    setLearningGoals(updated);
    syncActiveGoalWithList(goalId, updated);
  };

  const updateGoalStatus = (goalId, newStatus) => {
    const updated = learningGoals.map(g => {
      if (g.id === goalId) {
        if (newStatus === 'Active') {
          return { ...g, status: 'Active' };
        } else {
          return { ...g, status: newStatus };
        }
      } else if (newStatus === 'Active' && g.status === 'Active') {
        return { ...g, status: 'Paused' };
      }
      return g;
    });
    setLearningGoals(updated);

    const active = updated.find(g => g.status === 'Active');
    syncActiveGoalWithList(active ? active.id : null, updated);
  };

  const deleteGoal = (goalId) => {
    const updated = learningGoals.filter(g => g.id !== goalId);
    setLearningGoals(updated);

    const active = updated.find(g => g.status === 'Active');
    syncActiveGoalWithList(active ? active.id : null, updated);
  };

  // Direct action to update roadmap (from adapt roadmap panel)
  const updateActiveRoadmap = (newRoadmap) => {
    setRoadmap(newRoadmap);

    const totalSub = newRoadmap.reduce((acc, m) => acc + m.subtasks.length, 0);
    const compSub = newRoadmap.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
    const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;

    setLearningGoals(prevGoals =>
      prevGoals.map(g =>
        g.status === 'Active'
          ? { ...g, roadmap: newRoadmap, progress: progressPercent }
          : g
      )
    );
  };

  const loginUser = (email, password) => {
    setIsLoggedIn(true);
    setUser({
      name: email.split('@')[0],
      email: email,
      streak: 1,
      points: 100,
      rank: 'Novice Learner',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&h=256&fit=crop'
    });
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    setIsGoalSet(false);
    setLearningGoals([]);
    setActiveGoal({ topic: '', level: '', hoursPerWeek: 0, learningStyle: '', targetDate: '' });
    setRoadmap([]);
    setChatMessages([]);
  };

  const toggleSubtask = (moduleId, subtaskTitle) => {
    setRoadmap(prevRoadmap => {
      const updated = prevRoadmap.map(mod => {
        if (mod.id === moduleId) {
          const updatedSubtasks = mod.subtasks.map(sub => {
            if (sub.title === subtaskTitle) {
              const newStatus = !sub.completed;
              if (newStatus) {
                setUser(u => ({ ...u, points: u.points + 20 }));
              }
              return { 
                ...sub, 
                completed: newStatus,
                completedAt: newStatus ? new Date().toISOString() : null
              };
            }
            return sub;
          });

          const allCompleted = updatedSubtasks.every(s => s.completed);
          return {
            ...mod,
            subtasks: updatedSubtasks,
            completed: allCompleted
          };
        }
        return mod;
      });

      const totalSub = updated.reduce((acc, m) => acc + m.subtasks.length, 0);
      const compSub = updated.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
      const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;

      setLearningGoals(prevGoals =>
        prevGoals.map(g =>
          g.status === 'Active'
            ? { ...g, roadmap: updated, progress: progressPercent }
            : g
        )
      );

      return updated;
    });
  };

  const toggleModuleSelection = (moduleId) => {
    setRoadmap(prevRoadmap => {
      const updated = prevRoadmap.map(mod => {
        if (mod.id === moduleId) {
          const nextState = !mod.completed;
          const updatedSubtasks = mod.subtasks.map(sub => ({
            ...sub,
            completed: nextState,
            completedAt: nextState ? (sub.completedAt || new Date().toISOString()) : null
          }));
          if (nextState) {
            setUser(u => ({ ...u, points: u.points + 100 }));
          }
          return {
            ...mod,
            completed: nextState,
            subtasks: updatedSubtasks
          };
        }
        return mod;
      });

      const totalSub = updated.reduce((acc, m) => acc + m.subtasks.length, 0);
      const compSub = updated.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
      const progressPercent = totalSub > 0 ? Math.round((compSub / totalSub) * 100) : 0;

      setLearningGoals(prevGoals =>
        prevGoals.map(g =>
          g.status === 'Active'
            ? { ...g, roadmap: updated, progress: progressPercent }
            : g
        )
      );

      return updated;
    });
  };

  const clearChatHistory = () => {
    setChatMessages([]);
    setLearningGoals(prevGoals =>
      prevGoals.map(g =>
        g.status === 'Active'
          ? { ...g, chatHistory: [] }
          : g
      )
    );
  };

  const sendChatMessage = (text) => {
    if (!text.trim()) return;
    
    const userMsg = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    const updatedMessagesWithUser = [...chatMessages, userMsg];
    setChatMessages(updatedMessagesWithUser);
    
    setLearningGoals(prevGoals =>
      prevGoals.map(g =>
        g.status === 'Active'
          ? { ...g, chatHistory: updatedMessagesWithUser }
          : g
      )
    );

    // Simulate AI thinking and response
    setTimeout(() => {
      let replyText = `I hear you. Moving forward with ${activeGoal.topic}, let's trace this concept. `;
      const query = text.toLowerCase();
      
      if (query.includes('concept') || query.includes('explain') || query.includes('what is') || query.includes('how does')) {
        replyText = `Understood. In the context of ${activeGoal.topic}, this is generally structured as a central mechanism where components remain decoupled. For instance, in a system with asynchronous loops, handles manage execution tasks sequentially so memory doesn't leak. Does this make sense, or would you like a practical code snippet?`;
      } else if (query.includes('code') || query.includes('problem') || query.includes('syntax') || query.includes('write a')) {
        replyText = `Here is a clean implementation block illustrating that pattern in ${activeGoal.topic}:\n\n\`\`\`javascript\n// Reusable handler utility\nconst handleAction = async (payload) => {\n  try {\n    const response = await apiService.process(payload);\n    return { success: true, data: response };\n  } catch (error) {\n    console.error("Action handler failed:", error);\n    return { success: false, error: error.message };\n  }\n};\n\`\`\`\n\nNotice how the error boundary catches failures gracefully rather than stopping the app! Let me know if you need to translate this to another stack.`;
      } else if (query.includes('career') || query.includes('job') || query.includes('salary') || query.includes('industry')) {
        replyText = `To succeed in the industry as a ${activeGoal.topic}, focus on building a robust GitHub portfolio featuring 2-3 complex applications rather than small tutorials. Employers value systems design, tests coverage, and problem solving. You should aim to master your weekly mini-projects to build up this portfolio!`;
      } else if (query.includes('roadmap') || query.includes('schedule') || query.includes('milestone')) {
        replyText = `Looking at your active roadmap details, you are currently at a ${activeGoal.level} level. At your pacing commitments of ${activeGoal.hoursPerWeek} hours/week, mastering the remaining modules will require focused projects iteration. If you feel any section is too easy, let me know and we can adapt it!`;
      } else if (query.includes('weak') || query.includes('struggle') || query.includes('difficult')) {
        replyText = `It is completely normal to struggle with advanced topics! Let's identify the weak markers together. Review your Milestone Checklist and try rebuilding the mini-project in parts. If you want, I can generate a tailored adaptive exercise to help reinforce these concepts.`;
      } else if (query.includes('project') || query.includes('portfolio') || query.includes('ideas')) {
        replyText = `For building your profile as a ${activeGoal.topic}, here is a premium project idea:\n\n**System Diagnostics Broker**\n*   **Goal:** Build a dashboard panel monitoring background logs and service availability.\n*   **Stack:** Suitable API layers with micro-animations on state shifts.\n*   **Learning outcomes:** Async handling and telemetry mapping.\n\nWould you like me to extract a modular breakdown for this project?`;
      } else if (query.includes('interview') || query.includes('question') || query.includes('prep')) {
        replyText = `Let's run a Mock Interview simulation. Here is a common technical query for a ${activeGoal.topic} role:\n\n*Can you explain the main difference between synchronous execution blocking and asynchronous execution pooling, and how you would prevent race conditions in production?*\n\nTake a moment to draft your answer, send it over, and I will critique the system architecture choices and formatting!`;
      } else {
        replyText = `As your AI learning coach for ${activeGoal.topic}, I want to make sure your weekly milestone tasks align. We can discuss core concepts, troubleshoot code issues, or explore industry prep. What detail should we dive into next?`;
      }

      const aiReply = {
        id: `msg-${Date.now()}-ai`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatMessages(prev => {
        const nextChat = [...prev, aiReply];
        setLearningGoals(prevGoals =>
          prevGoals.map(g =>
            g.status === 'Active'
              ? { ...g, chatHistory: nextChat }
              : g
          )
        );
        return nextChat;
      });

      setUser(u => ({ ...u, points: u.points + 5 }));
    }, 1200);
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
