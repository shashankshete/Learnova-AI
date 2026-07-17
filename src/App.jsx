import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { GoalSetupPage } from './pages/GoalSetupPage';
import { DashboardPage } from './pages/DashboardPage';
import { LearningGoalsPage } from './pages/LearningGoalsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { AIChatAssistantPage } from './pages/AIChatAssistantPage';
import { ProgressTrackerPage } from './pages/ProgressTrackerPage';
import { ProfilePage } from './pages/ProfilePage';

// A private route guard component
const PrivateRoute = ({ children }) => {
  const { isLoggedIn } = useApp();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/goal-setup" element={<PrivateRoute><GoalSetupPage /></PrivateRoute>} />
          <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
          <Route path="/goals" element={<PrivateRoute><LearningGoalsPage /></PrivateRoute>} />
          <Route path="/roadmap" element={<PrivateRoute><RoadmapPage /></PrivateRoute>} />
          <Route path="/chat" element={<PrivateRoute><AIChatAssistantPage /></PrivateRoute>} />
          <Route path="/tracker" element={<PrivateRoute><ProgressTrackerPage /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
