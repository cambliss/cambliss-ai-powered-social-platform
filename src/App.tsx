import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import NewsFeed from './pages/NewsFeed';
import SocialFeed from './pages/SocialFeed';
import JournalistDashboard from './pages/JournalistDashboard';
import MessagesPage from './pages/MessagesPage';
import ProfilePage from './pages/ProfilePage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NewsProvider } from './contexts/NewsContext';

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/feed" /> : <LandingPage />} />
        <Route path="/auth" element={user ? <Navigate to="/feed" /> : <AuthPage />} />
        <Route path="/feed" element={user ? <NewsFeed /> : <Navigate to="/auth" />} />
        <Route path="/social" element={user ? <SocialFeed /> : <Navigate to="/auth" />} />
        <Route path="/dashboard" element={user ? <JournalistDashboard /> : <Navigate to="/auth" />} />
        <Route path="/messages" element={user ? <MessagesPage /> : <Navigate to="/auth" />} />
        <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/auth" />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <NewsProvider>
        <Router>
          <AppContent />
        </Router>
      </NewsProvider>
    </AuthProvider>
  );
}

export default App;