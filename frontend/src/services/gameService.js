import api from './api.js';

const getQuestion = async () => {
  try {
    const response = await api.get('/game/question');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch question:', error);
    throw error.response?.data || { message: 'Error fetching question' };
  }
};

export const gameService = {
  getQuestion,
};