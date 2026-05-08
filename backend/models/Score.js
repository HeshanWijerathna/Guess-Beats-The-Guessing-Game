import { db } from '../config/db.js';

const Score = {
  create: async ({ userId, score, difficulty }) => {
    const sql = 'INSERT INTO scores (user_id, score, difficulty) VALUES (?, ?, ?)';
    try {
      const [result] = await db.execute(sql, [userId, score, difficulty]);
      return result.insertId;
    } catch (error) {
      console.error('Error creating score:', error);
      throw error;
    }
  },

  findByUserId: async (userId) => {
    const sql = 'SELECT * FROM scores WHERE user_id = ? ORDER BY played_at DESC';
    try {
      const [rows] = await db.execute(sql, [userId]);
      return rows;
    } catch (error) {
      console.error('Error finding scores by user id:', error);
      throw error;
    }
  }
};

export default Score;