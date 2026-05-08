import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { scoreService } from '../services/scoreService.js';
import { Trophy, Award, Star, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        const data = await scoreService.getLeaderboardData();
        setLeaderboard(data);
      } catch (error) {
        toast.error('Could not load leaderboard. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const handleBack = () => {
    navigate(-1); 
  };

  // Helper function to get rank icon and styles
  const getRankDetails = (index) => {
    // --- "SUNRISE" THEME: Updated all styles for light mode ---
    switch (index) {
      case 0:
        return {
          icon: <Trophy className="w-6 h-6 text-yellow-500" />,
          style: 'bg-yellow-50 border-yellow-200',
          text: 'text-yellow-700 font-bold',
        };
      case 1:
        return {
          icon: <Award className="w-6 h-6 text-gray-400" />,
          style: 'bg-gray-100 border-gray-200',
          text: 'text-gray-600 font-semibold',
        };
      case 2:
        return {
          icon: <Award className="w-6 h-6 text-orange-500" />, 
          style: 'bg-orange-50 border-orange-200',
          text: 'text-orange-600 font-semibold',
        };
      case 3:
      case 4:
        return {
          icon: <Star className="w-6 h-6 text-primary" />, 
          style: 'bg-red-50 border-red-100', // Highlight for Top 5
          text: 'text-primary-dark font-medium',
        };
      default:
        return {
          icon: <span className="font-medium text-gray-500">{index + 1}</span>,
          style: 'bg-white border-gray-100',
          text: 'text-gray-700',
        };
    }
  };

  return (
    // --- "SUNRISE" THEME: bg-gray-50 (light) ---
    <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center py-12 px-4">
      <div className="max-w-3xl mx-auto w-full">
        
        {/* --- "SUNRISE" THEME: .btn-secondary (yellow) --- */}
        <button
          onClick={handleBack}
          className="btn btn-secondary mb-4 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="flex items-center justify-center gap-4 mb-8">
          {/* --- "SUNRISE" THEME: text-primary (red) --- */}
          <Trophy className="w-12 h-12 text-primary" />
          {/* --- "SUNRISE" THEME: text-gray-900 (dark text) --- */}
          <h1 className="text-4xl font-bold text-gray-900">Leaderboard</h1>
        </div>

        {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
        <div className="card w-full animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
          ) : leaderboard.length === 0 ? (
            // --- "SUNRISE" THEME: text-gray-600 ---
            <p className="text-center text-gray-600 py-12">No scores recorded yet. Be the first!</p>
          ) : (
            // --- "SUNRISE" THEME: divide-gray-200 ---
            <ul className="divide-y divide-gray-200">
              {leaderboard.map((player, index) => {
                const { icon, style, text } = getRankDetails(index);
                return (
                  <li
                    key={player.username}
                    className={`flex items-center p-4 transition-all duration-200 ${style} ${index < 5 ? 'rounded-lg my-2 border-2' : 'border-b'}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                      {icon}
                    </div>
                    <div className="ml-4 flex-1">
                      <p className={`text-lg ${text}`}>{player.username}</p>
                    </div>
                    <div className="ml-4">
                      <p className={`text-xl ${text}`}>{player.topScore} <span className="text-sm font-normal">pts</span></p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;