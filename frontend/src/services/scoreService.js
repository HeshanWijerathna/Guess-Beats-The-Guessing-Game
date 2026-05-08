import api from './api.js';

//Saves the user's score at the end of a game.
const saveScore = async ({ score, difficulty }) => {
  try {
    // Calls POST /api/scores/save
    const { data } = await api.post('/scores/save', { score, difficulty });
    return data;
  } catch (error) {
    console.error('Error saving score:', error);
    throw error.response?.data?.message || 'Failed to save score';
  }
};

//Gets the currently logged-in user's past scores.
const getScores = async () => {
  try {
    // Calls GET /api/scores/my-scores
    const { data } = await api.get('/scores/my-scores');
    return data;
  } catch (error) {
    console.error('Error fetching scores:', error);
    throw error.response?.data?.message || 'Failed to fetch scores';
  }
};

//Gets the public leaderboard data (top scores).
const getLeaderboardData = async () => {
  try {
    // Calls GET /api/scores/leaderboard
    const { data } = await api.get('/scores/leaderboard');
    return data;
  } catch (error) {
    console.error('Error fetching leaderboard data:', error);
    throw error.response?.data?.message || 'Failed to fetch leaderboard';
  }
};

// Export all functions in a single 'scoreService' object
export const scoreService = {
  saveScore,
  getScores,
  getLeaderboardData,
};