import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';

// Components
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import BackgroundAnimation from './components/BackgroundAnimation.jsx'; 

// Pages
import CoverPage from './pages/CoverPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DifficultyPage from './pages/DifficultyPage.jsx';
import GamePage from './pages/GamePage.jsx';
import GameOverPage from './pages/GameOverPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx'; 

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <BackgroundAnimation /> {}
      <Navbar />
      <main className="pt-20"> {}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<CoverPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} /> {/* ADD NEW ROUTE */}

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/difficulty" element={<DifficultyPage />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="/gameover" element={<GameOverPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;