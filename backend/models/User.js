import { db } from '../config/db.js';
import bcrypt from 'bcryptjs';

const User = {
  create: async ({ username, email, password }) => {
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
    try {
      const [result] = await db.execute(sql, [username, email, hashedPassword]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  },

  findByEmail: async (email) => {
    const sql = 'SELECT * FROM users WHERE email = ?';
    try {
      const [rows] = await db.execute(sql, [email]);
      return rows[0]; // Return the first user found, or undefined
    } catch (error) {
      throw error;
    }
  },

  findByUsername: async (username) => {
    const sql = 'SELECT * FROM users WHERE username = ?';
    try {
      const [rows] = await db.execute(sql, [username]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  findById: async (id) => {
    // Select all fields *except* password
    const sql = 'SELECT id, username, email, created_at FROM users WHERE id = ?';
    try {
      const [rows] = await db.execute(sql, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  matchPassword: async (enteredPassword, hashedPassword) => {
    try {
      return await bcrypt.compare(enteredPassword, hashedPassword);
    } catch (error) {
      throw error;
    }
  }
};

export default User;