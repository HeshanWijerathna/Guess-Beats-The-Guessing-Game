import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Heart, LogOut, LayoutDashboard, Trophy } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    // --- NEW "SUNRISE" THEME: White navbar ---
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo - Use new Red (primary) color */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Guess-Beats</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                {/* --- NEW "SUNRISE" THEME: Dark text --- */}
                <span className="text-gray-600 hidden sm:block">Welcome, <span className="font-bold text-gray-900">{user.username}</span>!</span>
                
                <Link 
                  to="/leaderboard"
                  // --- NEW "SUNRISE" THEME: Dark text, hover red ---
                  className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
                  title="Leaderboard"
                >
                  <Trophy className="h-5 w-5" />
                  <span className="hidden md:inline">Leaderboard</span>
                </Link>

                <Link 
                  to="/dashboard"
                  state={{ from: location.pathname }} // Pass current location
                  // --- NEW "SUNRISE" THEME: Dark text, hover red ---
                  className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
                  title="My Dashboard"
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="hidden md:inline">Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  // --- NEW "SUNRISE" THEME: Dark text, hover red ---
                  className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/leaderboard"
                  // --- NEW "SUNRISE" THEME: Dark text, hover red ---
                  className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
                  title="Leaderboard"
                >
                  <Trophy className="h-5 w-5" />
                  <span className="hidden md:inline">Leaderboard</span>
                </Link>
                {/* --- NEW "SUNRISE" THEME: Use Yellow (accent) for secondary --- */}
                <Link to="/login" className="btn btn-secondary">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;