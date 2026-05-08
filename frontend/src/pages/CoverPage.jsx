import React from 'react';
import { Link } from 'react-router-dom';
import { Play, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const CoverPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center text-center py-12 md:py-24 px-4">
      {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
      <div className="card max-w-2xl w-full animate-fadeInUp">
        {/* --- "SUNRISE" THEME: text-primary (red) --- */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-primary">
          Welcome to Guess-Beats!
        </h1>
        {/* --- "SUNRISE" THEME: text-gray-600 (dark text) --- */}
        <p className="mt-6 text-xl text-gray-600">
          Test your intuition. Guess the hearts, guess the carrots, and beat the clock!
        </p>
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          {isAuthenticated ? (
            <Link to="/difficulty" className="btn btn-primary btn-lg flex items-center justify-center gap-2 text-lg">
              <Play size={22} />
              Start Game
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary flex items-center justify-center gap-2 text-lg">
                <LogIn size={20} />
                Login to Play
              </Link>
              {/* --- "SUNRISE" THEME: btn-secondary (yellow) --- */}
              <Link to="/register" className="btn btn-secondary flex items-center justify-center gap-2 text-lg">
                <UserPlus size={20} />
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoverPage;