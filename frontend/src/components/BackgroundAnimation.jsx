import React, { useState, useEffect } from 'react';
import { Heart, Carrot } from 'lucide-react';

const BackgroundAnimation = () => {
  const [icons, setIcons] = useState([]);

  useEffect(() => {
    const generateIcons = () => {
      const newIcons = [];
      for (let i = 0; i < 15; i++) {
        const isHeart = i % 2 === 0;
        newIcons.push({
          id: i,
          icon: isHeart ? <Heart fill="currentColor" strokeWidth={0} /> : <Carrot fill="currentColor" strokeWidth={0} />,
          style: {
            top: '-10%',
            left: `${Math.random() * 100}%`,
            fontSize: `${280 + Math.random() * 300}px`, // 20px to 60px
            // --- NEW "SUNRISE" THEME COLORS ---
            color: isHeart ? 'rgba(255, 86, 86)' : 'rgba(140, 228, 255)', 
            // --- END NEW THEME COLORS ---
            animationDuration: `${10 + Math.random() * 10}s`, 
            animationDelay: `${Math.random() * 15}s`,
          },
        });
      }
      setIcons(newIcons);
    };
    generateIcons();
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden" aria-hidden="true">
      <ul className="absolute inset-0">
        {icons.map((icon) => (
          <li
            key={icon.id}
            className="absolute block animate-floatFade"
            style={icon.style}
          >
            {icon.icon}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BackgroundAnimation;