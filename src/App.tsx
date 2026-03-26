import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-8 relative bg-void text-cyan font-pixel screen-tear">
      <div className="bg-static"></div>
      
      <header className="text-center z-10 mt-8">
        <h1 className="text-5xl md:text-7xl font-bold tracking-widest mb-2 glitch-text" data-text="SYSTEM.OVERRIDE">
          SYSTEM.OVERRIDE
        </h1>
        <p className="text-magenta tracking-[0.3em] text-xl md:text-2xl mt-4">EXECUTE: SNAKE_PROTOCOL // AUDIO_STIMULUS</p>
      </header>

      <main className="flex flex-col xl:flex-row items-center justify-center gap-12 w-full max-w-6xl z-10">
        <div className="flex-1 flex justify-center w-full border-4 border-cyan p-4 relative shadow-[0_0_20px_var(--color-cyan)] bg-void">
          <div className="absolute top-0 left-0 bg-cyan text-void px-2 py-1 text-lg font-bold">SECTOR_1: KINETIC_TEST</div>
          <SnakeGame />
        </div>
        
        <div className="flex-1 flex justify-center w-full xl:max-w-md border-4 border-magenta p-4 relative shadow-[0_0_20px_var(--color-magenta)] bg-void">
          <div className="absolute top-0 left-0 bg-magenta text-void px-2 py-1 text-lg font-bold">SECTOR_2: AUDITORY_FEED</div>
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
