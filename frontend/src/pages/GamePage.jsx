import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gameService } from '../services/gameService.js';
import { scoreService } from '../services/scoreService.js';
import { useAuth } from '../context/AuthContext.jsx';
import KeypadSolution from '../components/KeypadSolution.jsx';
import KeypadCarrots from '../components/KeypadCarrots.jsx';
import Timer from '../components/Timer.jsx';
import { Heart, Carrot, XCircle, CheckCircle, HelpCircle, LogOut, AlertTriangle, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

// Updated rules
const GAME_RULES = {
  easy:   { a: { pts: 10, time: 10 }, b: { pts: 10, time: 0 }, c: { pts: 0, time: 5 }, d: { pts: 0, time: -5 } },
  medium: { a: { pts: 10, time: 15 }, b: { pts: 10, time: 0 }, c: { pts: 0, time: 5 }, d: { pts: 0, time: -10 } },
  hard:   { a: { pts: 15, time: 20 }, b: { pts: 10, time: 0 }, c: { pts: 0, time: 5 }, d: { pts: 0, time: -15 } },
};
// Start timer at 90s
const INITIAL_TIME = 90;
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const GamePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  const [difficulty, setDifficulty] = useState('easy');
  const [score, setScore] = useState(0);
  const [scorePop, setScorePop] = useState(0); // For score animation
  const [time, setTime] = useState(INITIAL_TIME); 
  const [isPaused, setIsPaused] = useState(true); 
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [solutionGuess, setSolutionGuess] = useState('');
  const [carrotsGuess, setCarrotsGuess] = useState('');
  const [showImage, setShowImage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [showLeaveModal, setShowLeaveModal] = useState(false); 
  
  const hasGameEnded = useRef(false);

  // Set difficulty from navigation state
  useEffect(() => {
    if (location.state?.difficulty) {
      setDifficulty(location.state.difficulty);
    } else {
      navigate('/difficulty');
    }
  }, [location.state, navigate]);

  // Fetch first question
  useEffect(() => {
    fetchNextQuestion();
  }, []);

  // Game Over logic when time runs out
  useEffect(() => {
    if (time <= 0 && !hasGameEnded.current) {
      endGame('timeup');
    }
  }, [time]);

  const fetchNextQuestion = async () => {
    setLoading(true);
    setIsPaused(true); 
    setError(null);
    setShowImage(false);
    setSolutionGuess('');
    setCarrotsGuess('');
    setFeedback({ message: '', type: '' });
    
    try {
      const data = await gameService.getQuestion();
      setCurrentQuestion(data);
      setIsPaused(false); // Unpause timer
    } catch (err) {
      setError('Failed to load question. Please try again.');
      toast.error('Failed to load question. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Centralized function to end the game
  const endGame = async (reason) => {
    if (hasGameEnded.current) return; 
    hasGameEnded.current = true;
    setIsPaused(true);

    if (reason === 'timeup') {
      try {
        await scoreService.saveScore({ score, difficulty });
        toast.success('Score saved!');
      } catch (err) {
        console.error("Failed to save score:", err);
        toast.error('Failed to save score.');
      }
      navigate('/gameover', { state: { finalScore: score, difficulty } });
    } else if (reason === 'leave') {
      navigate('/'); // Go to cover page, score is not saved
    }
  };

  // Handle the guess logic
  const handleGuess = () => {
    if (!solutionGuess || !carrotsGuess) {
      setFeedback({ message: 'Please enter a guess for both fields.', type: 'fail' });
      setTimeout(() => setFeedback({ message: '', type: '' }), 1500);
      return;
    }
    
    setIsPaused(true); 

    const solGuessNum = parseInt(solutionGuess, 10);
    const carGuessNum = parseInt(carrotsGuess, 10);
    const { solution: correctSolution, carrots: correctCarrots } = currentQuestion;
    
    const isSolutionCorrect = (solGuessNum === correctSolution);
    const isCarrotsCorrect = (carGuessNum === correctCarrots);
    const rules = GAME_RULES[difficulty];
    
    let result;
    if (isSolutionCorrect && isCarrotsCorrect) {
      result = rules.a;
      setFeedback({ message: `Correct! +${result.pts} pts, +${result.time}s`, type: 'success' });
    } else if (isSolutionCorrect && !isCarrotsCorrect) {
      result = rules.b;
      setFeedback({ message: `Hearts correct! +${result.pts} pts.`, type: 'partial' });
    } else if (!isSolutionCorrect && isCarrotsCorrect) {
      result = rules.c;
      setFeedback({ message: `Carrots correct! +${result.time}s`, type: 'partial' });
    } else {
      result = rules.d;
      setFeedback({ message: `Incorrect. ${result.time}s`, type: 'fail' });
    }

    if (result.pts > 0) {
      setScorePop(prev => prev + 1); // Trigger score pop animation
    }
    setScore(prev => prev + result.pts);
    setTime(prev => Math.max(0, prev + result.time)); 
    
    // --- TIMING LOGIC ---
    setTimeout(() => {
      setFeedback({ message: '', type: '' });
      setShowImage(true);
      
      setTimeout(() => {
        fetchNextQuestion();
      }, 5000); // 5-second delay for image

    }, 1500); // 1.5-second delay for message
    // --- END TIMING LOGIC ---
  };
  
  // Leave game modal logic
  const handleLeaveGame = () => {
    setIsPaused(true);
    setShowLeaveModal(true);
  };
  
  const confirmLeave = () => {
    setShowLeaveModal(false);
    endGame('leave');
  };

  const cancelLeave = () => {
    setShowLeaveModal(false);
    if (!loading && !showImage) {
      setIsPaused(false); // Resume timer
    }
  };


  if (loading && !currentQuestion) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }
  if (error) {
    return <div className="text-center py-20 text-2xl text-red-600">{error}</div>; 
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center p-4">
      
      {/* Leave Game Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          {/* --- "SUNRISE" THEME: .card is white --- */}
          <div className="card w-full max-w-md text-center">
            <AlertTriangle className="w-16 h-16 text-primary mx-auto mb-4" /> {/* Use primary (red) */}
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Leave Game?</h2> {/* Dark text */}
            <p className="text-gray-600 mb-6"> {/* Dark text */}
              Are you sure you want to leave? Your score will **not** be saved.
            </p>
            <div className="flex justify-center gap-4">
              <button onClick={cancelLeave} className="btn btn-secondary"> {/* Yellow button */}
                Cancel
              </button>
              <button onClick={confirmLeave} className="btn btn-danger"> {/* Red button */}
                Leave Game
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Top Bar */}
      {/* --- "SUNRISE" THEME: .card is white --- */}
      <div className="card w-full grid grid-cols-3 gap-4 items-center mb-6 p-4">
        <div className="text-left">
          {/* --- "SUNRISE" THEME: text-gray-500 --- */}
          <span className="text-sm text-gray-500">Score</span>
          <div 
            key={scorePop} 
            className="text-2xl sm:text-3xl font-bold animate-pop text-primary" 
          >
            {score}
          </div>
        </div>
        
        <div className="text-center">
          {/* --- "SUNRISE" THEME: text-gray-500 --- */}
          <span className="text-sm text-gray-500">Time</span>
          <Timer time={time} setTime={setTime} isPaused={isPaused} />
        </div>
        
        <div className="text-right">
           {/* --- "SUNRISE" THEME: text-gray-500 --- */}
           <span className="text-sm text-gray-500">Difficulty</span>
           {/* --- "SUNRISE" THEME: Green/Orange/Red text --- */}
          <div className={`text-2xl sm:text-3xl font-bold capitalize ${
            difficulty === 'easy' ? 'text-green-600' :
            difficulty === 'medium' ? 'text-secondary-dark' : 
            'text-primary-dark' 
          }`}>{difficulty}</div>
        </div>
      </div>

      {/* Game Area */}
      {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
      <div className="card w-full animate-fadeInUp">
        {/* Image/Feedback Area */}
        {/* --- "SUNRISE" THEME: bg-gray-100 --- */}
        <div className="relative w-full h-48 sm:h-64 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden mb-6">
          {showImage ? (
            <img 
              src={`${API_URL}/game/image-proxy?url=${encodeURIComponent(currentQuestion.question)}`}
              alt="Game Question" 
              className="w-full h-full object-contain animate-fadeIn"
              onError={(e) => { 
                e.target.onerror = null; 
                e.target.src="https://via.placeholder.com/400x300/ff5656/ffffff?text=Image+Load+Error"; 
              }}
            />
          ) : (
            // --- "SUNRISE" THEME: text-gray-500 ---
            <div className="text-gray-500 flex flex-col items-center">
              <HelpCircle size={48} />
              <span className="text-xl font-semibold mt-2">Image Hidden</span>
              <span className="text-sm">Submit your guess to reveal the image.</span>
            </div>
          )}
          {/* Feedback Overlay (already white text, so it's fine) */}
          {feedback.message && (
             <div className={`absolute inset-0 flex items-center justify-center text-center p-4 ${
                feedback.type === 'success' ? 'bg-green-500/80' :
                feedback.type === 'partial' ? 'bg-blue-500/80' : 'bg-red-500/80'
             } text-white text-2xl sm:text-3xl font-bold animate-pulseFeedback`}>
              {feedback.type === 'success' && <ShieldCheck size={40} className="mr-4" />}
              {feedback.type === 'fail' && <XCircle size={40} className="mr-4" />}
              {feedback.message}
             </div>
          )}
        </div>

        {/* Input & Keypad Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hearts (Solution) */}
          <div className="flex flex-col items-center">
            {/* --- "SUNRISE" THEME: text-gray-900 --- */}
            <label className="text-lg font-semibold mb-2 flex items-center gap-2 text-gray-900">
              <Heart className="text-primary" /> Guess Hearts
            </label>
            <input
              type="text"
              readOnly
              value={solutionGuess || '?'}
              // --- "SUNRISE" THEME: read-only:bg-gray-100 ---
              className="input-field text-center text-3xl font-bold h-16 mb-4 read-only:bg-gray-100"
            />
            <KeypadSolution 
              onInput={setSolutionGuess} 
              currentValue={solutionGuess} 
              isDisabled={showImage || loading} 
            />
          </div>

          {/* Carrots */}
          <div className="flex flex-col items-center">
            {/* --- "SUNRISE" THEME: text-gray-900 & text-secondary --- */}
            <label className="text-lg font-semibold mb-2 flex items-center gap-2 text-gray-900">
              <Carrot className="text-secondary" /> Guess Carrots
            </label>
            <input
              type="text"
              readOnly
              value={carrotsGuess || '?'}
              // --- "SUNRISE" THEME: read-only:bg-gray-100 ---
              className="input-field text-center text-3xl font-bold h-16 mb-4 read-only:bg-gray-100"
            />
            <KeypadCarrots 
              onInput={setCarrotsGuess} 
              currentValue={carrotsGuess} 
              isDisabled={showImage || loading}
            />
          </div>
        </div>
        
        {/* Guess Button */}
        <button
          onClick={handleGuess}
          disabled={showImage || loading || !solutionGuess || !carrotsGuess} // Disable if no guess
          className="btn btn-primary w-full text-2xl py-4 mt-8" 
        >
          {loading ? 'Loading...' : showImage ? 'Waiting...' : 'Guess!'}
        </button>
        
        {/* Leave Game Button */}
        <button
          onClick={handleLeaveGame}
          disabled={hasGameEnded.current}
          className="btn btn-secondary w-full text-lg py-3 mt-4 flex items-center justify-center gap-2" 
        >
          <LogOut size={20} />
          Leave Game
        </button>
      </div>
    </div>
  );
};

export default GamePage;