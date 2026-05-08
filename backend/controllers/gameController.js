import asyncHandler from 'express-async-handler';
import axios from 'axios';

// The real API URL you provided
const API_URL = 'http://marcconrad.com/uob/heart/api.php';

// @desc    Get a random game question
// @route   GET /api/game/question
// @access  Private
export const getQuestion = asyncHandler(async (req, res) => {
  try {
    // Call the external API to get a new question
    const { data } = await axios.get(API_URL);




    // The API returns data like:
    // { "question": "...", "solution": 8, "carrots": 1 }
    // We just send this data directly to our frontend.
    if (data && data.question && data.solution !== undefined && data.carrots !== undefined) {
      res.json(data);
    } else {
      res.status(500).json({ message: 'Received invalid data from API' });
    }
  } catch (error) {
    console.error('Error fetching question from external API:', error.message);
    res.status(500).json({ message: 'Failed to fetch new question' });
  }
});

// @desc    Image proxy to fix CORS issues
// @route   GET /api/game/image-proxy
// @access  Private
export const getImageProxy = asyncHandler(async (req, res) => {
  const { url } = req.query;
  if (!url) {
    return res.status(400).json({ message: 'No URL provided' });
  }

  try {
    // Fetch the image from the URL as a buffer
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const contentType = response.headers['content-type'];
    
    // Send the image back to the frontend
    res.setHeader('Content-Type', contentType);
    res.send(response.data);
  } catch (error) {
    console.error('Image proxy error:', error.message);
    res.status(500).json({ message: 'Failed to fetch image' });
  }
});