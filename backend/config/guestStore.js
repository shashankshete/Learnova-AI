// Shared in-memory store for guest mode simulation (bypasses database commits)
const guestStore = {
  goals: [],
  progress: {
    completedModules: 0,
    completedTasks: 0,
    studyHours: 0,
    xp: 0,
    badges: [],
    streak: 1
  },
  chats: {} // maps goalId -> array of messages
};

module.exports = guestStore;
