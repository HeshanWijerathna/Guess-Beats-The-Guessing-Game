import express from 'express';
import { saveScore, getScores, getLeaderboard } from '../controllers/scoreController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/save', protect, saveScore);
router.get('/my-scores', protect, getScores);

// Public route for the leaderboard
// Not using 'protect' middleware here because anyone should be able to see the leaderboard.
router.get('/leaderboard', getLeaderboard);

export default router;