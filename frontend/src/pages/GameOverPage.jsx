import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { PartyPopper, BarChart, RotateCcw, Home } from 'lucide-react';

const GameOverPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get score from navigation state, default to 0
  const finalScore = location.state?.finalScore ?? 0;
  const difficulty = location.state?.difficulty ?? 'N/A';

  // Prevent going back to the /game page
  useEffect(() => {
    // Push a new state to history to "trap" the back button
    window.history.pushState(null, '', window.location.href);
    
    const handlePopState = (e) => {
      // On back button press, redirect to home
      e.preventDefault();
      navigate('/', { replace: true });
    };

    window.addEventListener('popstate', handlePopState);

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
      {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
      <div className="card text-center max-w-md w-full animate-fadeInUp">
        {/* --- "SUNRISE" THEME: Use Sky Blue --- */}
        <PartyPopper className="w-20 h-20 text-sky-500 mx-auto mb-6" />
        {/* --- "SUNRISE" THEME: text-gray-900 (dark text) --- */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Game Over!</h1>
        
        {/* --- "SUNRISE" THEME: text-gray-600 --- */}
        <p className="text-lg text-gray-600 mb-2">You played on <strong className="font-semibold capitalize">{difficulty}</strong> mode</p>
        {/* --- "SUNRISE" THEME: text-gray-700 --- */}
        <p className="text-2xl text-gray-700 mb-8">
          Your final score is:
          {/* --- "SUNRISE" THEME: text-primary (red) --- */}
          <span className="block text-6xl font-bold text-primary mt-2">{finalScore}</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* --- "SUNRISE" THEME: .btn-primary (red) --- */}
          <Link to="/difficulty" className="btn btn-primary flex items-center justify-center gap-2">
            <RotateCcw size={18} />
            Play Again
          </Link>
          
          {/* --- "SUNRISE" THEME: .btn-secondary (yellow) --- */}
          <Link 
            to="/dashboard" 
            state={{ from: '/gameover' }} 
            className="btn btn-secondary flex items-center justify-center gap-2"
          >
            <BarChart size={18} />
            My Scores
          </Link>
          
          {/* --- "SUNRISE" THEME: .btn-secondary (yellow) --- */}
          <Link to="/" className="btn btn-secondary flex items-center justify-center gap-2 sm:col-span-2">
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GameOverPage;