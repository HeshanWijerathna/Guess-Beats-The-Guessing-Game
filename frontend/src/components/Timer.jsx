import React, { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';

const Timer = ({ time, setTime, isPaused }) => {
  const intervalRef = useRef(null);
  const prevTime = useRef(time); 
  const [timeEffect, setTimeEffect] = useState(null); 

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPaused, setTime]);


  useEffect(() => {
    if (time > prevTime.current) {
      setTimeEffect('add'); 
    } else if (time < prevTime.current && prevTime.current - time > 1) {
      setTimeEffect('remove'); 
    }
    prevTime.current = time; // Update previous time
  }, [time]);
 

  const formattedTime = `${String(Math.floor(time / 60)).padStart(2, '0')}:${String(time % 60).padStart(2, '0')}`;


  let animationClass = '';
  if (timeEffect === 'add') {
    animationClass = 'animate-pop text-green-600';
  } else if (timeEffect === 'remove') {
    animationClass = 'animate-shake text-red-600';
  }

  return (
    <div 
      className={`text-3xl font-bold flex items-center justify-center ${animationClass || 'text-gray-900'}`}
      onAnimationEnd={() => setTimeEffect(null)} // Reset animation state
    >
      <Clock className="mr-2" />
      <span>{formattedTime}</span>
    </div>
  );
};

export default Timer;