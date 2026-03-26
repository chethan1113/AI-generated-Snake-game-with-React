import React, { useEffect, useRef, useState } from 'react';

const GRID_SIZE = 20;
const TILE_SIZE = 20;
const CANVAS_SIZE = GRID_SIZE * TILE_SIZE;
const BASE_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAME_OVER'>('IDLE');
  const [shake, setShake] = useState(0);

  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const dirRef = useRef<Point>({ x: 0, y: -1 });
  const nextDirRef = useRef<Point>({ x: 0, y: -1 });
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const lastMoveTimeRef = useRef<number>(0);
  const reqRef = useRef<number>(0);

  const spawnFood = (snake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
    }
    foodRef.current = newFood;
  };

  const reset = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    dirRef.current = { x: 0, y: -1 };
    nextDirRef.current = { x: 0, y: -1 };
    setScore(0);
    spawnFood(snakeRef.current);
    setGameState('PLAYING');
    setShake(0);
    lastMoveTimeRef.current = performance.now();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && gameState !== 'PLAYING') {
        reset();
        return;
      }

      const currentDir = dirRef.current;
      switch (e.key) {
        case 'ArrowUp': case 'w':
          if (currentDir.y !== 1) nextDirRef.current = { x: 0, y: -1 }; break;
        case 'ArrowDown': case 's':
          if (currentDir.y !== -1) nextDirRef.current = { x: 0, y: 1 }; break;
        case 'ArrowLeft': case 'a':
          if (currentDir.x !== 1) nextDirRef.current = { x: -1, y: 0 }; break;
        case 'ArrowRight': case 'd':
          if (currentDir.x !== -1) nextDirRef.current = { x: 1, y: 0 }; break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      ctx.fillStyle = '#020202';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
      for (let i = 0; i <= CANVAS_SIZE; i += TILE_SIZE) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, CANVAS_SIZE); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(CANVAS_SIZE, i); ctx.stroke();
      }

      ctx.fillStyle = '#FF00FF';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#FF00FF';
      ctx.fillRect(foodRef.current.x * TILE_SIZE + 2, foodRef.current.y * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);
      ctx.shadowBlur = 0;

      snakeRef.current.forEach((segment, i) => {
        ctx.fillStyle = i === 0 ? '#FFFFFF' : '#00FFFF';
        ctx.shadowBlur = i === 0 ? 10 : 5;
        ctx.shadowColor = '#00FFFF';
        ctx.fillRect(segment.x * TILE_SIZE + 1, segment.y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
      });
      ctx.shadowBlur = 0;
    };

    const update = (time: number) => {
      if (gameState === 'PLAYING') {
        const speed = Math.max(40, BASE_SPEED - Math.floor(score / 50) * 5);
        if (time - lastMoveTimeRef.current > speed) {
          lastMoveTimeRef.current = time;
          dirRef.current = nextDirRef.current;
          
          const head = snakeRef.current[0];
          const newHead = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

          if (
            newHead.x < 0 || newHead.x >= GRID_SIZE ||
            newHead.y < 0 || newHead.y >= GRID_SIZE ||
            snakeRef.current.some(s => s.x === newHead.x && s.y === newHead.y)
          ) {
            setGameState('GAME_OVER');
            setShake(20);
            return;
          }

          snakeRef.current.unshift(newHead);

          if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
            setScore(s => s + 10);
            spawnFood(snakeRef.current);
            setShake(5);
          } else {
            snakeRef.current.pop();
          }
        }
      }
      draw();
      reqRef.current = requestAnimationFrame(update);
    };

    reqRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(reqRef.current);
  }, [gameState, score]);

  useEffect(() => {
    if (shake > 0) {
      const timer = setTimeout(() => setShake(0), 200);
      return () => clearTimeout(timer);
    }
  }, [shake]);

  const shakeStyle = shake > 0 ? { transform: `translate(${Math.random() * shake - shake/2}px, ${Math.random() * shake - shake/2}px)` } : {};

  return (
    <div className="flex flex-col items-center w-full mt-10" style={shakeStyle}>
      <div className="flex justify-between w-full max-w-[400px] mb-2 text-2xl">
        <span className="text-cyan">DATA_COLLECTED: {score}</span>
        <span className="text-magenta">{gameState === 'PLAYING' ? 'ACTIVE' : 'HALTED'}</span>
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="bg-void border-2 border-cyan"
        />
        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 bg-void/80 flex flex-col items-center justify-center text-center p-4">
            <h2 className="text-5xl text-magenta mb-4 glitch-text" data-text={gameState === 'GAME_OVER' ? 'FATAL_ERROR' : 'AWAITING_INPUT'}>
              {gameState === 'GAME_OVER' ? 'FATAL_ERROR' : 'AWAITING_INPUT'}
            </h2>
            <p className="text-cyan mb-4 text-2xl animate-pulse">PRESS SPACE TO INITIALIZE</p>
            {gameState === 'GAME_OVER' && <p className="text-white text-xl">FINAL_DATA: {score}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
