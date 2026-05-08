import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
export const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400);
    throw new Error('Please provide all fields');
  }
  if (password.length < 6) {
    res.status(400);
    throw new Error('Password must be at least 6 characters long');
  }

  const userExistsByEmail = await User.findByEmail(email);
  if (userExistsByEmail) {
    res.status(400);
    throw new Error('User with this email already exists');
  }
  
  const userExistsByUsername = await User.findByUsername(username);
  if (userExistsByUsername) {
    res.status(400);
    throw new Error('User with this username already exists');
  }

  const newUserId = await User.create({ username, email, password });

  if (newUserId) {
    const user = await User.findById(newUserId);
    generateToken(res, user.id);
    res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } else {
    res.status(500);
    throw new Error('Failed to create user');
  }
});

// @desc    Auth user & get token (Login)
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findByEmail(email);
  if (user && (await User.matchPassword(password, user.password))) {
    generateToken(res, user.id);
    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Logout user / clear cookie
export const logoutUser = asyncHandler(async (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'User logged out successfully' });
});

// @desc    Get user profile
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = req.user;
  if (user) {
    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});