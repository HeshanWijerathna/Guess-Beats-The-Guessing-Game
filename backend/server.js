import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { initDB } from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import scoreRoutes from './routes/scoreRoutes.js';
import gameRoutes from './routes/gameRoutes.js';

dotenv.config();

// --- DATABASE CONNECTION ---
try {
  await initDB();
  console.log('MySQL Database connected and tables ensured.');
} catch (error) {
  console.error('Failed to initialize database:', error);
  process.exit(1); // Exit process with failure
}
// --- END DATABASE CONNECTION ---

const port = process.env.PORT || 5000;
const app = express();

// CORS configuration
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true // Allow cookies
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser middleware
app.use(cookieParser());

// API Routes
app.get('/', (req, res) => {
  res.send('Guess-Beats API Running (Database Mode)');
});

app.use('/api/auth', authRoutes);
app.use('/api/scores', scoreRoutes);
app.use('/api/game', gameRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});