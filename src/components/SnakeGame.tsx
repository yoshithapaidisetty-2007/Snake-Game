import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const directionRef = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood({ x: 5, y: 5 });
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => prev + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (directionRef.current.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (directionRef.current.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (directionRef.current.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (directionRef.current.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > INITIAL_SPEED) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-8 p-10 bg-black/80 border-2 border-cyan-500/50 relative overflow-hidden group shadow-[10px_10px_0_rgba(6,182,212,0.1)]">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none pixel-grid"></div>

      <div className="flex justify-between w-full mb-2 z-10 font-pixel">
        <div className="flex flex-col">
          <span className="text-cyan-400 opacity-60 text-sm uppercase tracking-widest">DATA_POINTS</span>
          <span className="text-5xl font-black text-cyan-400 tabular-nums glitch-text leading-none">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-fuchsia-400 opacity-60 text-sm uppercase tracking-widest">MAX_RECOVERY</span>
          <span className="text-5xl font-black text-fuchsia-400 tabular-nums glitch-text leading-none">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
        style={{ 
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(80vw, 400px)',
          height: 'min(80vw, 400px)'
        }}
      >
        <AnimatePresence>
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute border border-black/30"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                backgroundColor: i === 0 ? '#22d3ee' : '#0891b2',
                boxShadow: i === 0 ? '0 0 15px #22d3ee' : 'none',
                zIndex: snake.length - i
              }}
            />
          ))}
          <motion.div
            key={`food-${food.x}-${food.y}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            className="absolute bg-fuchsia-500 shadow-[0_0_20px_#d946ef]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          />
        </AnimatePresence>

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 pixel-grid"
            >
              <div className="text-center p-8 border-2 border-fuchsia-500 shadow-[8px_8px_0_#f0f] animate-noise">
                <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase font-pixel">
                  {isGameOver ? (
                    <span className="text-red-500 glitch-text">SEGMENTATION_FAULT</span>
                  ) : (
                    <span className="text-cyan-400">INPUT_HALTED</span>
                  )}
                </h2>
                <button
                  onClick={resetGame}
                  className="group relative flex items-center gap-3 px-8 py-3 bg-fuchsia-500 hover:bg-fuchsia-400 text-black font-bold uppercase transition-all active:scale-95 shadow-[5px_5px_0_#000]"
                >
                  <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                  <span className="font-pixel text-xl">REBOOT_SYSTEM</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-6 text-[10px] font-mono text-cyan-400/30 uppercase tracking-[0.3em] hidden sm:flex">
        <span>[DIR_ARROWS] MOVE</span>
        <span>•</span>
        <span>[SPACE] OVERRIDE</span>
      </div>
    </div>
  );
}

