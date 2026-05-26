import { useState, useEffect, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [[10, 10]];
const INITIAL_DIRECTION = [0, -1];
const INITIAL_FOOD = [15, 5];

export default function ArcadeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const boardRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem('arcade_highscore');
    if (stored) setHighScore(parseInt(stored, 10));
  }, []);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
    if (boardRef.current) boardRef.current.focus();
  };

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const newHead = [head[0] + direction[0], head[1] + direction[1]];

        // Wall collision
        if (newHead[0] < 0 || newHead[0] >= GRID_SIZE || newHead[1] < 0 || newHead[1] >= GRID_SIZE) {
          handleGameOver();
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment[0] === newHead[0] && segment[1] === newHead[1])) {
          handleGameOver();
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Eat food
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore(s => s + 10);
          setFood([
            Math.floor(Math.random() * GRID_SIZE),
            Math.floor(Math.random() * GRID_SIZE)
          ]);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [isPlaying, gameOver, direction, food]);

  const handleGameOver = () => {
    setGameOver(true);
    setIsPlaying(false);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('arcade_highscore', score.toString());
    }
  };

  const handleKeyDown = (e) => {
    if (!isPlaying) return;
    
    // Prevent default scrolling
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
    }

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
        if (direction[1] !== 1) setDirection([0, -1]);
        break;
      case 'ArrowDown':
      case 's':
        if (direction[1] !== -1) setDirection([0, 1]);
        break;
      case 'ArrowLeft':
      case 'a':
        if (direction[0] !== 1) setDirection([-1, 0]);
        break;
      case 'ArrowRight':
      case 'd':
        if (direction[0] !== -1) setDirection([1, 0]);
        break;
      default:
        break;
    }
  };

  return (
    <div className="h-full flex flex-col items-center">
      <h3 className="text-2xl font-press-start text-neon-green mb-2 text-glow w-full text-left border-b border-neon-green/30 pb-2">
        [SYSTEM_OVERRIDE]
      </h3>
      
      <div className="flex justify-between w-full max-w-md mb-4 text-term-amber font-bold">
        <div>SCORE: {score}</div>
        <div>HI-SCORE: {highScore}</div>
      </div>

      <div 
        ref={boardRef}
        className="relative bg-black border-4 border-neon-green border-glow outline-none flex items-center justify-center"
        style={{ width: '300px', height: '300px' }}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Render Snake */}
        {snake.map((segment, index) => (
          <div
            key={index}
            className="absolute bg-neon-green"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment[0] / GRID_SIZE) * 100}%`,
              top: `${(segment[1] / GRID_SIZE) * 100}%`,
              boxShadow: index === 0 ? '0 0 10px #39ff14' : 'none'
            }}
          />
        ))}

        {/* Render Food */}
        <div
          className="absolute bg-cyber-pink"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food[0] / GRID_SIZE) * 100}%`,
            top: `${(food[1] / GRID_SIZE) * 100}%`,
            boxShadow: '0 0 10px #ff007f'
          }}
        />

        {/* Overlays */}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center text-center p-4">
            <div>
              <p className="text-neon-green mb-4">Use W,A,S,D or Arrows to move.</p>
              <button 
                onClick={startGame}
                className="px-4 py-2 border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-colors font-press-start text-sm"
              >
                INSERT COIN
              </button>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-4">
            <h4 className="text-cyber-pink text-xl font-press-start mb-2 animate-pulse">GAME OVER</h4>
            <p className="text-neon-green mb-6">Final Score: {score}</p>
            <button 
              onClick={startGame}
              className="px-4 py-2 border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-colors font-press-start text-xs"
            >
              TRY AGAIN
            </button>
            
            {score > 0 && score === highScore && (
              <p className="text-term-amber mt-4 text-xs font-bold animate-bounce">
                NEW HIGH SCORE! Go to 'Establish Link' to save it.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
