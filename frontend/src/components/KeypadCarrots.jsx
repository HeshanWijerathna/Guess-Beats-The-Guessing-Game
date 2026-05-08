import React from 'react';
import { Delete } from 'lucide-react'; 

const KeypadCarrots = ({ onInput, currentValue, isDisabled }) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ' ', '0', '⌫'];

  const handlePress = (key) => {
    if (isDisabled) return; // 🛑 Ignore presses when disabled
    if (key === '⌫') {
      onInput(currentValue.slice(0, -1)); 
    } else if (currentValue.length < 3) { // Max 3 digits
      onInput(currentValue + key);
    }
  };

  return (
    <div
      className={`grid grid-cols-3 gap-2 w-full max-w-xs mx-auto ${
        isDisabled ? 'opacity-50 pointer-events-none' : ''
      }`}
    >
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => handlePress(key)}
          disabled={isDisabled}
          className={`
            py-4 text-xl font-bold rounded-lg transition-all duration-200
            ${key === '⌫'
              ? 'bg-yellow-100 text-yellow-800 col-span-1 hover:bg-yellow-200 focus:ring-2 focus:ring-yellow-300'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-2 focus:ring-gray-300'}
          `}
        >
          {key === '⌫' ? <Delete className="mx-auto" size={24} /> : key}
        </button>
      ))}
    </div>
  );
};

export default KeypadCarrots;
