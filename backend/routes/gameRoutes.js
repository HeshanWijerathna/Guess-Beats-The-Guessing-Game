import express from 'express';
// Add getImageProxy to the import
import { getQuestion, getImageProxy } from '../controllers/gameController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Getting a question 
router.get('/question', protect, getQuestion);

// Add the new proxy route
router.get('/image-proxy', protect, getImageProxy);

export default router;