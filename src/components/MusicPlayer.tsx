import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'ALGORITHMIC_ODYSSEY.WAV', artist: 'AI_GEN_ALPHA', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEON_SYNAPSE.WAV', artist: 'AI_GEN_BETA', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'DIGITAL_HORIZON.WAV', artist: 'AI_GEN_GAMMA', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const playNext = () => { setCurrentTrackIndex((p) => (p + 1) % TRACKS.length); setIsPlaying(true); };
  const playPrev = () => { setCurrentTrackIndex((p) => (p - 1 + TRACKS.length) % TRACKS.length); setIsPlaying(true); };

  return (
    <div className="flex flex-col items-center w-full mt-10 bg-void text-cyan p-6">
      <div className="w-full flex justify-between items-end mb-4 border-b-2 border-magenta pb-2">
        <span className="text-lg text-magenta">AUDIO_STREAM_ACTIVE</span>
        <span className="text-sm animate-pulse">FREQ: 44.1kHz</span>
      </div>

      <div className="w-full mb-8">
        <h2 className="text-3xl font-bold text-cyan truncate glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h2>
        <p className="text-magenta text-xl truncate mt-2">SRC: {currentTrack.artist}</p>
      </div>

      <audio ref={audioRef} src={currentTrack.url} onEnded={playNext} />

      <div className="flex items-center justify-between w-full mb-10">
        <button onClick={playPrev} className="p-3 border-2 border-cyan hover:bg-cyan hover:text-void transition-colors">
          <SkipBack className="w-8 h-8" />
        </button>
        <button onClick={togglePlay} className="p-5 border-2 border-magenta hover:bg-magenta hover:text-void transition-colors shadow-[0_0_15px_var(--color-magenta)]">
          {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10" />}
        </button>
        <button onClick={playNext} className="p-3 border-2 border-cyan hover:bg-cyan hover:text-void transition-colors">
          <SkipForward className="w-8 h-8" />
        </button>
      </div>

      <div className="flex items-center gap-4 w-full border-t-2 border-cyan pt-6">
        <button onClick={() => setIsMuted(!isMuted)} className="text-magenta hover:text-cyan">
          {isMuted || volume === 0 ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
        </button>
        <input
          type="range" min="0" max="1" step="0.01" value={isMuted ? 0 : volume}
          onChange={(e) => { setVolume(parseFloat(e.target.value)); if (isMuted) setIsMuted(false); }}
          className="flex-1 h-2 bg-void border border-cyan appearance-none cursor-pointer accent-magenta"
        />
      </div>
    </div>
  );
}
