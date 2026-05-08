import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, Carrot, CheckCircle, XCircle, ChevronLeft } from 'lucide-react';

// Updated rules
const difficulties = {
  easy: {
    title: 'Easy',
    rules: { a: { pts: 10, time: '+10' }, b: { pts: 10, time: '0' }, c: { pts: 0, time: '+5' }, d: { pts: 0, time: '-5' } },
    color: 'text-green-600', 
    border: 'border-green-300 hover:border-green-500'
  },
  medium: {
    title: 'Medium',
    rules: { a: { pts: 10, time: '+15' }, b: { pts: 10, time: '0' }, c: { pts: 0, time: '+5' }, d: { pts: 0, time: '-10' } },
    color: 'text-secondary-dark', 
    border: 'border-secondary/50 hover:border-secondary'
  },
  hard: {
    title: 'Hard',
    rules: { a: { pts: 15, time: '+20' }, b: { pts: 10, time: '0' }, c: { pts: 0, time: '+5' }, d: { pts: 0, time: '-15' } },
    color: 'text-primary-dark', 
    border: 'border-primary/50 hover:border-primary'
  },
};

const DifficultyCard = ({ title, rules, color, border, onSelect, delay }) => {
  const ruleItems = [
    { icon: <CheckCircle className="text-green-500" />, text: `Both Correct: <strong class="text-green-600">${rules.a.pts} pts, ${rules.a.time}s</strong>` },
    { icon: <Heart className="text-primary" />, text: `Hearts Correct: <strong class="text-gray-800">${rules.b.pts} pts, ${rules.b.time}s</strong>` },
    { icon: <Carrot className="text-secondary" />, text: `Carrots Correct: <strong class="text-gray-800">${rules.c.pts} pts, ${rules.c.time}s</strong>` },
    { icon: <XCircle className="text-primary" />, text: `Both Wrong: <strong class="text-primary-dark">${rules.d.pts} pts, ${rules.d.time}s</strong>` }
  ];

  return (
    // --- "SUNRISE" THEME: .card is white, animate-fadeInUp ---
    <div 
      className={`card cursor-pointer transition-all duration-300 ${border} border-2 hover:shadow-primary/20 animate-fadeInUp`}
      style={{ animationDelay: delay }}
      onClick={onSelect}
    >
      <h3 className={`text-3xl font-bold mb-6 text-center ${color}`}>
        {title}
      </h3>
      <ul className="space-y-3">
        {ruleItems.map((item, index) => (
          <li key={index} className="flex items-center gap-3">
            <div className="flex-shrink-0">{item.icon}</div>
            {/* --- "SUNRISE" THEME: text-gray-600 --- */}
            <span className="text-gray-600 text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item.text }} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const DifficultyPage = () => {
  const navigate = useNavigate();

  const selectDifficulty = (difficulty) => {
    navigate('/game', { state: { difficulty } });
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Back Button */}
        <div className="w-full mb-4 text-left">
           {/* --- "SUNRISE" THEME: btn-secondary (yellow) --- */}
          <Link to="/" className="btn btn-secondary flex items-center gap-2 w-auto px-4 py-2">
            <ChevronLeft size={20} />
            Back to Home
          </Link>
        </div>
        
        <div className="text-center">
          {/* --- "SUNRISE" THEME: text-gray-900/600 --- */}
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-gray-900">Select Difficulty</h1>
          <p className="text-lg text-gray-600 mb-10">Choose your challenge. Rules change for each level.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <DifficultyCard 
            title={difficulties.easy.title}
            rules={difficulties.easy.rules} 
            color={difficulties.easy.color}
            border={difficulties.easy.border}
            onSelect={() => selectDifficulty('easy')}
            delay="0ms" 
          />
          <DifficultyCard 
            title={difficulties.medium.title}
            rules={difficulties.medium.rules} 
            color={difficulties.medium.color}
            border={difficulties.medium.border}
            onSelect={() => selectDifficulty('medium')}
            delay="100ms"
          />
          <DifficultyCard 
            title={difficulties.hard.title}
            rules={difficulties.hard.rules} 
            color={difficulties.hard.color}
            border={difficulties.hard.border}
            onSelect={() => selectDifficulty('hard')} 
            delay="200ms"
          />
        </div>
      </div>
    </div>
  );
};

export default DifficultyPage;