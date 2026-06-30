import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [currentMove, setCurrentMove] = useState('dance');

  const toggle = useCallback(() => setIsPlaying(prev => !prev), []);

  const moves = ['dance', 'spin', 'bounce', 'wiggle'];

  const changeMove = useCallback((move) => {
    setCurrentMove(move);
  }, []);

  return { isPlaying, toggle, speed, setSpeed, currentMove, changeMove, moves };
}
