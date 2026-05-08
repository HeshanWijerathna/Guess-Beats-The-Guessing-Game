import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { scoreService } from '../services/scoreService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { ArrowLeft, BarChart, Calendar, Star, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const DashboardPage = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchScores = async () => {
      if (!user) return; 
      try {
        setLoading(true);
        const data = await scoreService.getScores();
        data.sort((a, b) => new Date(b.played_at) - new Date(a.played_at));
        setScores(data);
        setError(null);
      } catch (err) {
        const message = err.message || 'Failed to fetch scores.';
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [user]);

  const handleBack = () => {
    navigate(-1); // Go back one page in history
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper to get color classes for difficulty
  const getDifficultyClass = (difficulty) => {
    // --- "SUNRISE" THEME: Green/Orange/Red ---
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-secondary/20 text-secondary-dark'; 
      case 'hard': return 'bg-primary/20 text-primary-dark'; 
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl mx-auto">
        
        {/* --- "SUNRISE" THEME: .btn-secondary (yellow) --- */}
        <button
          onClick={handleBack}
          className="btn btn-secondary mb-4 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        
        <div className="flex items-center gap-4 mb-6">
          {/* --- "SUNRISE" THEME: text-primary (red) --- */}
          <BarChart size={36} className="text-primary" />
          {/* --- "SUNRISE" THEME: text-gray-900 (dark text) --- */}
          <h1 className="text-4xl font-bold text-gray-900">
            {user?.username}'s Dashboard
          </h1>
        </div>

        {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
        <div className="card w-full animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          {/* --- "SUNRISE" THEME: text-gray-900 (dark text) --- */}
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Recent Scores</h2>
          
          {loading && (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
          )}
          {error && <p className="text-center text-red-600">{error}</p>}
          
          {!loading && !error && scores.length === 0 && (
            // --- "SUNRISE" THEME: text-gray-600 ---
            <p className="text-center text-gray-600 py-12">You haven't completed any games yet. Play a game to see your scores here!</p>
          )}

          {!loading && !error && scores.length > 0 && (
            <div className="overflow-x-auto">
              {/* --- "SUNRISE" THEME: Light theme table --- */}
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Score
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Difficulty
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date Played
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {scores.map((score) => (
                    <tr key={score.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {/* --- "SUNRISE" THEME: text-accent-dark --- */}
                          <Star size={18} className="text-accent-dark mr-2" />
                          <span className="text-lg font-bold text-gray-900">{score.score}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-sm font-semibold rounded-full capitalize ${getDifficultyClass(score.difficulty)}`}>
                          {score.difficulty}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         {/* --- "SUNRISE" THEME: text-gray-600 --- */}
                         <div className="flex items-center text-sm text-gray-600">
                          <Calendar size={16} className="mr-2" />
                          {formatDate(score.played_at)}
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;