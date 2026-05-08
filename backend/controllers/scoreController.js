import asyncHandler from 'express-async-handler';
import { db } from '../config/db.js'; 
import Score from '../models/Score.js';

// @desc    Save a new score
// @route   POST /api/scores/save
// @access  Protected
export const saveScore = asyncHandler(async (req, res) => {
  const { score, difficulty } = req.body;
  const userId = req.user.id; // Get user ID from 'protect' middleware

  if (score === undefined || !difficulty) {
    res.status(400);
    throw new Error('Score and difficulty are required.');
  }

  // Use the Score model to create a new score
  const scoreId = await Score.create({ userId, score, difficulty });
  
  if (scoreId) {
    res.status(201).json({ id: scoreId, score, difficulty });
  } else {
    res.status(500);
    throw new Error('Failed to save score.');
  }
});

// @desc    Get current user's scores
// @route   GET /api/scores/my-scores
// @access  Protected
export const getScores = asyncHandler(async (req, res) => {
  const userId = req.user.id; // Get user ID from 'protect' middleware
  
  // Use the Score model to find scores by user ID
  const scores = await Score.findByUserId(userId);
  
  res.status(200).json(scores);
});

// @desc    Get public leaderboard
// @route   GET /api/scores/leaderboard
// @access  Public
export const getLeaderboard = asyncHandler(async (req, res) => {
  // This is a custom query, so we use 'db' directly
  const sql = `
    SELECT
      u.username,
      MAX(s.score) AS topScore
    FROM scores AS s
    JOIN users AS u ON s.user_id = u.id
    GROUP BY u.id, u.username
    ORDER BY topScore DESC
    LIMIT 100`;
  
  try {
    const [rows] = await db.query(sql); 
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500);
    throw new Error('Server error while fetching leaderboard.');
  }
});